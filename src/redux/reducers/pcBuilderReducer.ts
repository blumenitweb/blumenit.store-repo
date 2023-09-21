import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";

export const pcBuilderState = {
  products: { results: [], count: 0 },
  pcBuilderItems: [],
  selected: null,
  totalCost: 0,
  totalItem: 0,
  prices: [0, 100000],
  ids: [],
};

// export type pcBuilderList = {
//   id: number;
//   category_id: number;
//   category_name: string;
//   name: string;
//   price: number;
//   imgUrl?: string;
// };

export const pcBuilderSlice = createSlice({
  name: "pcBuilder",
  initialState: pcBuilderState,
  reducers: {
    initilizePcBuilder: (state, action: PayloadAction<any>) => {
      let items = action.payload;
      return {
        ...state,
        pcBuilderItems: items,
      };
    },
    setProducts: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        products: action.payload,
      };
    },
    setSelected: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        selected: action.payload,
        prices: [0, 100000],
        ids: [],
      };
    },
    setPrices: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        prices: action.payload,
      };
    },
    setIds: (state, action: PayloadAction<any>) => {
      return {
        ...state,
        ids: action.payload,
      };
    },
    addItemToPcBuilder: (state, action: PayloadAction<any>) => {
      let item = action.payload;
      let items = state.pcBuilderItems;

      if (items.length > 0) {
        let index = items.findIndex((e) => e.id == state.selected.id);
        
        // console.log(item.price, typeof(item.price));

        if (index !== -1) {
          items[index].item = item;
          state.totalCost += Number(item.price);
          state.totalItem += 1;
        }
      }
      state.pcBuilderItems = items;

      // return {
      //   ...state,
      //   pcBuilderItems: items,
      // };
    },
    removeItemToPcBuilder: (state, action: PayloadAction<any>) => {
      let items = state.pcBuilderItems;

      let index = items.findIndex((e) => e.id == action.payload);
      if (index !== -1) {
        state.totalCost -= items[index].item.price;
        state.totalItem -= 1;
        items[index].item = null;
      }
      state.pcBuilderItems = items;
    },

    filterValueStore: (state, action: PayloadAction<any>) => {
      let value = action.payload;
      let items = state.pcBuilderItems;

      if (value === "all") {
        items = state.pcBuilderItems;
      } else {
        items = state.pcBuilderItems.filter((e) => e.category_name === value);
      }

      return {
        ...state,
        pcBuilderItems: items,
      };
    },

    clearPcbuilder: (state) => {
      state.pcBuilderItems = [];
      state.totalCost = 0;
      state.totalItem = 0;
    },
  },
});

export const selectedCate = (state: RootState) => state.pcBuilder.selected;

export const selectPcbuilderItems = (state: RootState) => state.pcBuilder;

export default pcBuilderSlice.reducer;

export const {
  initilizePcBuilder,
  setSelected,
  addItemToPcBuilder,
  removeItemToPcBuilder,
  clearPcbuilder,
  setProducts,
  setPrices,
  setIds,
} = pcBuilderSlice.actions;
