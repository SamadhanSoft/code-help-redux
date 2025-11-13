import { configureStore } from "@reduxjs/toolkit";
import CounterReduce from "../feature/counter/CounterSlice";

export const store = configureStore({
  reducer: {
    counter: CounterReduce,
  },
});
