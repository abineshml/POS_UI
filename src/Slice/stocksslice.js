import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import stocksservice from '../Service/stocksservice.js'


const initialState={
    iseditstockloading:false,
    iseditstocksuccess:false,
    iseditstockerror:false,
    editstockSucceesMessage:'',


}
export const editstock = createAsyncThunk(
    'stocks/editstock',
    async (data, thunkAPI) => {
        try {
            console.log('datadata', data)
            return await stocksservice.editstock(data)
        }
        catch (error) {
            const message = (error.response && error.response.data
                && error.response.data.message) || error.message || error.tostring()

            return thunkAPI.rejectWithValue(message)
        }
    }
)

export const stocksslice = createSlice({
    name: "stocks",
    initialState,
    reducers: {
        reseteditstock: (state) => {
            state.iseditstockloading = false
            state.iseditstocksuccess = false
            state.iseditstockerror = false
            state.editstockSucceesMessage = ''
        },

    },

extraReducers: (builder) => {
        builder
         .addCase(editstock.pending, (state) => {
                        state.iseditstockloading = true
                        state.iseditstocksuccess = false
                        state.iseditstockerror = false
        
                    })
        .addCase(editstock.fulfilled, (state,action) => {
                        state.iseditstockloading = false
                        state.iseditstocksuccess = true
                        state.iseditstockerror = false
                        state.editstockSucceesMessage=action.payload.message

        
                    })
        .addCase(editstock.rejected, (state) => {
                        state.iseditstockloading = false
                        state.iseditstocksuccess = false
                        state.iseditstockerror = true
        
                    })          
                       }
    })
export default stocksslice.reducer;
export const { reseteditstock } = stocksslice.actions;