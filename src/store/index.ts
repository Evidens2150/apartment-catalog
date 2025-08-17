// Modules
import { defineStore } from 'pinia';
import { ref } from "vue";
// Types
import { IApartment, ISort, IFilter, IFilterAvailableValues } from '@/types';

const isProduction = process.env.NODE_ENV === 'production';
const baseUrl = isProduction ? 'https://evidens2150.github.io/apartment-catalog' : 'http://localhost:3000';

export const useCommonStore = defineStore('commonStore', () => {
  // State
  const pageSize: number = 20;
  const apartmentList = ref<IApartment[]>([]);
  const filteredApartmentList = ref<IApartment[]>([]);
  const filterAvailableValues = ref<IFilterAvailableValues>({
    minPrice: 0,
    maxPrice: 1,
    minArea: 0,
    maxArea: 1,
    roomCountAvailable: [1],
  });
  const filter = ref<IFilter>({
    minPrice: 0,
    maxPrice: 1,
    minArea: 0,
    maxArea: 1,
    roomCount: 1,
  });
  const sort = ref<ISort>({
    sortKey: 'id',
    sortOrder: 'asc',
  });
  const isLoading = ref<boolean>(false);
  const errorData = ref<string>('');
  const currentPage = ref<number>(1);
  const isFilterProcess = ref<boolean>(false);

  // Actions
  const fillApartmentList = async() => {
    try {
      const response = await fetch(`${baseUrl}/data.json`);
      const data = await response.json();
      apartmentList.value = data;
    } catch (error) {
      throw(error)
    }
  };

  const fillFilterValues = () => {
    const prices: number[] = [];
    const areas: number[] = [];
    const rooms: number[] = [];

    apartmentList.value.forEach(item => {
      prices.push(item.price);
      areas.push(item.area);
      rooms.push(item.rooms);
    })

    filterAvailableValues.value.minPrice = Math.min(...prices);
    filterAvailableValues.value.maxPrice = Math.max(...prices);

    filterAvailableValues.value.minArea = Math.min(...areas);
    filterAvailableValues.value.maxArea = Math.max(...areas);

    filterAvailableValues.value.roomCountAvailable = Array.from(new Set(rooms)).sort((a,b) => a - b);

    setFilterDefault();
  };

  const setSort = async(newSort: ISort) => {
    if (isFilterProcess.value) return;
    isFilterProcess.value = true;

    Object.assign(sort.value, newSort);

    sessionStorage.setItem('sort', JSON.stringify(sort.value));
    await updateFilteredList();
    isFilterProcess.value = false;
  };

  const setFilter = async(newFilter: IFilter) => {
    if (isFilterProcess.value) return;
    isFilterProcess.value = true;

    Object.assign(filter.value, newFilter);

    await applyFilter();
    isFilterProcess.value = false;
  };

  const applyFilter = async() => {
    sessionStorage.setItem('filter', JSON.stringify(filter.value));
    setPage(1);
    await updateFilteredList();
  };

  const setFilterDefault = () => {
    const defaultFilter: IFilter = {
      minPrice: filterAvailableValues.value.minPrice,
      maxPrice: filterAvailableValues.value.maxPrice,
      minArea: filterAvailableValues.value.minArea,
      maxArea: filterAvailableValues.value.maxArea,
      roomCount: 1,
    };

    Object.assign(filter.value, defaultFilter);
  };

  const resetFilter = async() => {
    if (isFilterProcess.value) return;
    isFilterProcess.value = true;

    const newSort: ISort = {
      sortKey: 'id',
      sortOrder: 'asc',
    };
    Object.assign(sort.value, newSort);
    sessionStorage.setItem('sort', JSON.stringify(newSort));

    setFilterDefault();
    await applyFilter();

    isFilterProcess.value = false;
  };

  const updateFilteredList = async(isDeffer: boolean = true) => {
    const { sortKey, sortOrder } = sort.value;
    const { minPrice, maxPrice, minArea, maxArea, roomCount } = filter.value;

    if (isDeffer) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    filteredApartmentList.value = apartmentList.value
    .sort((apartmentA, apartmentB) => {
      if (sortOrder === 'asc') {
        return apartmentA[sortKey] - apartmentB[sortKey];
      }

      return apartmentB[sortKey] - apartmentA[sortKey];
    })
    .filter(apartment => {
      if (apartment.price < minPrice) return false;
      if (apartment.price > maxPrice) return false;
      if (apartment.area < minArea) return false;
      if (apartment.area > maxArea) return false;
      if (apartment.rooms !== roomCount) return false;
      

      return true;
    });
  };

  const setPage = (newPage: number) => {
    currentPage.value = newPage;
    sessionStorage.setItem('page', JSON.stringify(currentPage.value));
  };

  const loadMore = async() => {
    if (isFilterProcess.value) return;
    isFilterProcess.value = true;

    await new Promise(resolve => setTimeout(resolve, 500));
    setPage(currentPage.value + 1);

    isFilterProcess.value = false;
  };

  const initCatalogData = async() => {
    try {
      isLoading.value = true;
      await fillApartmentList();
      fillFilterValues();

      const savedFilter: string | null = sessionStorage.getItem('filter');
      const savedSort: string | null = sessionStorage.getItem('sort');
      const savedPage: string | null = sessionStorage.getItem('page');

      if (savedFilter) {
        Object.assign(filter.value, JSON.parse(savedFilter));
      }

      if (savedSort) {
        Object.assign(sort.value, JSON.parse(savedSort));
      }

      if (savedPage) {
        currentPage.value = JSON.parse(savedPage);
      }

      await updateFilteredList(false);
    } catch (error) {
      errorData.value = `Ошибка загрузки данных: ${error}`;
    } finally {
      isLoading.value = false;
    }
  };

  // Getters
  const slicedApartmentList = computed((): IApartment[] =>
    filteredApartmentList.value.slice(0, currentPage.value * pageSize)
  );

  const hasMore = computed((): boolean =>
    filteredApartmentList.value.length > slicedApartmentList.value.length
  );

  // Hooks
  initCatalogData();

  return {
    // State
    sort,
    filterAvailableValues,
    filter,
    isLoading,
    errorData,
    isFilterProcess,
    // Actions
    setSort,
    setFilter,
    resetFilter,
    loadMore,
    // Getters
    hasMore,
    slicedApartmentList,
  }
});