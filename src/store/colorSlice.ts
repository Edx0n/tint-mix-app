import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ColorState { baseColor: string; }
const initialState: ColorState = { baseColor: '#6366f1' };

export const colorSlice = createSlice({
  name: 'color',
  initialState,
  reducers: { setBaseColor: (state, action: PayloadAction<string>) => { state.baseColor = action.payload; } }
});
export const { setBaseColor } = colorSlice.actions;
export default colorSlice.reducer;