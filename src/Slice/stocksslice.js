import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import stocksservice from '../Service/stocksservice'

const initialState = {
    iseditstockloading: false,
    iseditstocksuccess: false,
    iseditstockerror: false,
    editstockSucceesMessage: '',

    isaddstockisloading: false,
    isaddstockissuccess: false,
    isaddstockiserror: false,
    addstockmessage: '',

    isgetallstocksloading: false,
    isgetallstocksuccess: false,
    isgetallstockserror: false,
    allstocks: [],

    isgetbystockbycodeisloading: false,
    isgetbystockbycodeissuccess: false,
    isgetbystockbycodeiserror: false,
    stockbycode: [],

    issearchstockloading: false,
    issearchstocksuccess: false,
    issearchstockerror: false,

    
    previousStocks: null,
    addedStockCode: null
}

export const Addstock = createAsyncThunk(
    'stocks/Addstock',
    async (data, thunkAPI) => {
        try {
            return await stocksservice.Addstock(data)
        } catch (error) {
            const message =
                (error.response && error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)

export const getallstocks = createAsyncThunk(
    'stocks/getallstocks',
    async (data, thunkAPI) => {
        try {
            return await stocksservice.getallstocks(data)
        } catch (error) {
            const message =
                (error.response && error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)

export const getbystockbycode = createAsyncThunk(
    'stocks/getbystockbycode',
    async (data, thunkAPI) => {
        try {
            return await stocksservice.getbystockbycode(data)
        } catch (error) {
            const message =
                (error.response && error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)

export const editstock = createAsyncThunk(
    'stocks/editstock',
    async (data, thunkAPI) => {
        try {
            return await stocksservice.editstock(data)
        } catch (error) {
            const message =
                (error.response && error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)

export const SearchStockByName = createAsyncThunk(
    'Stocks/SearchStockByName',
    async (ItemName, thunkAPI) => {
        try {
            return await stocksservice.searchStockByName(ItemName)
        } catch (error) {
            const message =
                (error.response && error.response.data &&
                    error.response.data.detail) ||
                error.message ||
                error.toString()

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

        resetSearchStockByName: (state) => {
            state.issearchstockloading = false
            state.issearchstocksuccess = false
            state.issearchstockerror = false
        }
    },

    extraReducers: (builder) => {
        builder

            
            .addCase(editstock.pending, (state, action) => {
                state.iseditstockloading = true
                state.iseditstocksuccess = false
                state.iseditstockerror = false

                
                state.previousStocks = JSON.parse(
                    JSON.stringify(state.allstocks)
                )

                const updatedData = action.meta.arg
                const itemCode = updatedData.ItemCode ?? updatedData.itemCode

                
                state.allstocks = state.allstocks.map((item) => {
                    const currentCode = item.ItemCode ?? item.itemCode

                    if (currentCode === itemCode) {
                        return {
                            ...item,
                            ...updatedData
                        }
                    }

                    return item
                })
            })

            .addCase(editstock.fulfilled, (state, action) => {
                state.iseditstockloading = false
                state.iseditstocksuccess = true
                state.iseditstockerror = false

                state.editstockSucceesMessage =
                    action.payload?.message || ''

                state.previousStocks = null
            })

            .addCase(editstock.rejected, (state) => {
                state.iseditstockloading = false
                state.iseditstocksuccess = false
                state.iseditstockerror = true

               
                if (state.previousStocks !== null) {
                    state.allstocks = state.previousStocks
                }

                state.previousStocks = null
            })

           
            .addCase(Addstock.pending, (state, action) => {
                state.isaddstockisloading = true
                state.isaddstockissuccess = false
                state.isaddstockiserror = false

                const newStock = action.meta.arg
                const itemCode = newStock.ItemCode ?? newStock.itemCode

                state.addedStockCode = itemCode

                
                const alreadyExists = state.allstocks.some(
                    (item) =>
                        (item.ItemCode ?? item.itemCode) === itemCode
                )

                if (!alreadyExists) {
                    state.allstocks.unshift(newStock)
                }
            })

            .addCase(Addstock.fulfilled, (state, action) => {
                state.isaddstockissuccess = true
                state.isaddstockisloading = false
                state.isaddstockiserror = false

                state.addstockmessage =
                    action.payload?.message || ''

                state.addedStockCode = null
            })

            .addCase(Addstock.rejected, (state) => {
                state.isaddstockiserror = true
                state.isaddstockisloading = false
                state.isaddstockissuccess = false

                
                if (state.addedStockCode !== null) {
                    state.allstocks = state.allstocks.filter(
                        (item) =>
                            (item.ItemCode ?? item.itemCode) !==
                            state.addedStockCode
                    )
                }

                state.addedStockCode = null
            })

            
            .addCase(getallstocks.pending, (state) => {
                state.isgetallstocksloading = true
                state.isgetallstocksuccess = false
                state.isgetallstockserror = false
            })

            .addCase(getallstocks.fulfilled, (state, action) => {
                state.isgetallstocksloading = false
                state.isgetallstocksuccess = true
                state.isgetallstockserror = false

                state.allstocks = action.payload
            })

            .addCase(getallstocks.rejected, (state) => {
                state.isgetallstocksloading = false
                state.isgetallstocksuccess = false
                state.isgetallstockserror = true
            })

            
            .addCase(getbystockbycode.pending, (state) => {
                state.isgetbystockbycodeisloading = true
                state.isgetbystockbycodeissuccess = false
                state.isgetbystockbycodeiserror = false
            })

            .addCase(getbystockbycode.fulfilled, (state, action) => {
                state.isgetbystockbycodeisloading = false
                state.isgetbystockbycodeissuccess = true
                state.isgetbystockbycodeiserror = false

                state.stockbycode = action.payload
            })

            .addCase(getbystockbycode.rejected, (state) => {
                state.isgetbystockbycodeisloading = false
                state.isgetbystockbycodeissuccess = false
                state.isgetbystockbycodeiserror = true
            })

            
            .addCase(SearchStockByName.pending, (state) => {
                state.issearchstockloading = true
                state.issearchstocksuccess = false
                state.issearchstockerror = false
            })

            .addCase(SearchStockByName.fulfilled, (state, action) => {
                state.issearchstockloading = false
                state.issearchstocksuccess = true
                state.allstocks = action.payload
            })

            .addCase(SearchStockByName.rejected, (state) => {
                state.issearchstockloading = false
                state.issearchstockerror = true
            })
    }
})

export const {
    reseteditstock,
    resetSearchStockByName
} = stocksslice.actions

export default stocksslice.reducer