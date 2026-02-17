// // store/makeStore.ts
// import { configureStore } from "@reduxjs/toolkit";
// import { api } from "@/redux/api/api";

// export const makeStore = () =>
//   configureStore({
//     reducer: {
//       [api.reducerPath]: api.reducer,
//     },
//     middleware: (gDM) => gDM().concat(api.middleware),
//   });

// export type AppStore = ReturnType<typeof makeStore>;
// export type RootState = ReturnType<AppStore["getState"]>;
import { configureStore } from "@reduxjs/toolkit";
import { api } from "@/redux/api/api";

export const makeStore = () => {
  return configureStore({
    reducer: {
      [api.reducerPath]: api.reducer,
    },
    middleware: (gDM) => gDM().concat(api.middleware),
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
