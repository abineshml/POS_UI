import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ItemService from '../Service/ItemService'


const initialState = {
    isregisterLoading: false,
    isregisterSuccess: false,
    isregisterError: false,
    RegMessage: '',

    isgetItemLoading: false,
    isgetItemSuccess: false,
    isgetItemError: false,
    Item: [],

    isStocksLoading: false,
    isStocksSuccess: false,
    isStocksError: false,
    Stocks: [],

    isDeleteitemLoading: false,
    isDeleteitemSuccess: false,
    isDeleteitemError: false,
    DelMessage: '',

    isGetItemByNameLoading: false,
    isGetItemByNameSuccess: false,
    isGetItemByNameError: false,

    isedititemLoading: false,
    isedititemSuccess: false,
    isedititemError: false,

    selectedItem: [],
    UpdateMessage: '',
};


export const registeritem = createAsyncThunk(
    'Items/registeritem',
    async (data, thunkAPI) => {
        try {
            return await ItemService.registeritem(data)
        }
        catch (error) {
            const message = (error.response && error.response.data
                && error.response.data.message) || error.message || error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)


export const getallStocks = createAsyncThunk(
    'Stocks/getallStocks',
    async (data, thunkAPI) => {
        try {
            return await ItemService.getallStocks(data)
        }
        catch (error) {
            const message = (error.response && error.response.data
                && error.response.data.message) || error.message || error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)


export const registerStocks = createAsyncThunk(
    'Stocks/registerStocks',
    async (data, thunkAPI) => {
        try {
            return await ItemService.registerStocks(data)
        }
        catch (error) {
            const message = (error.response && error.response.data
                && error.response.data.message) || error.message || error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)


export const getallitem = createAsyncThunk(
    'Items/getallitem',
    async (data, thunkAPI) => {
        try {
            return await ItemService.getallitem(data)
        }
        catch (error) {
            const message = (error.response && error.response.data
                && error.response.data.message) || error.message || error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)


export const Deleteitem = createAsyncThunk(
    'Items/Deleteitem',
    async (Itemname, thunkAPI) => {
        try {
            return await ItemService.Deleteitem(Itemname)
        }
        catch (error) {
            const message = (error.response && error.response.data
                && error.response.data.message) || error.message || error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)


export const getItemByName = createAsyncThunk(
    'Items/getItemByName',
    async (Itemname, thunkAPI) => {
        try {
            return await ItemService.getItemByName(Itemname)
        }
        catch (error) {
            const message = (error.response && error.response.data
                && error.response.data.message) || error.message || error.toString()

            return thunkAPI.rejectWithValue(message)
        }
    }
)


export const edititem = createAsyncThunk(
    'Items/UpdateItem',
    async (Itemname, thunkAPI) => {
        try {
            return await ItemService.edititem(Itemname);
        }
        catch (error) {
            const message = (error.response && error.response.data
                && error.response.data.message) || error.message || error.toString();

            return thunkAPI.rejectWithValue(message);
        }
    }
);


export const ItemSlice = createSlice({
    name: 'Items',
    initialState,

    reducers: {

        resetRegisterItem: (state) => {
            state.isregisterLoading = false
            state.isregisterSuccess = false
            state.isregisterError = false
            state.RegMessage = ''
        },

        resetDeleteItem: (state) => {
            state.isDeleteitemLoading = false
            state.isDeleteitemSuccess = false
            state.isDeleteitemError = false
            state.DelMessage = ''
        },

        resetUpdateItem: (state) => {
            state.isedititemLoading = false
            state.isedititemSuccess = false
            state.isedititemError = false
            state.UpdateMessage = ''
        }

    },

    extraReducers: (builder) => {
        builder

        
        .addCase(registeritem.pending, (state) => {
            state.isregisterLoading = true
            state.isregisterSuccess = false
            state.isregisterError = false
        })

        .addCase(registeritem.fulfilled, (state, action) => {
            state.isregisterLoading = false
            state.isregisterSuccess = true
            state.RegMessage = action.payload.message
        })

        .addCase(registeritem.rejected, (state) => {
            state.isregisterLoading = false
            state.isregisterError = true
        })


       
        .addCase(getallitem.pending, (state) => {
            state.isgetItemLoading = true
            state.isgetItemSuccess = false
            state.isgetItemError = false
        })

        .addCase(getallitem.fulfilled, (state, action) => {
            state.isgetItemLoading = false
            state.isgetItemSuccess = true
            state.isgetItemError = false
            state.Item = action.payload
        })

        .addCase(getallitem.rejected, (state) => {
            state.isgetItemLoading = false
            state.isgetItemSuccess = false
            state.isgetItemError = true
        })


       
        .addCase(registerStocks.pending, (state) => {
            state.isStocksLoading = true
            state.isStocksSuccess = false
            state.isStocksError = false
        })

        .addCase(registerStocks.fulfilled, (state) => {
            state.isStocksLoading = false
            state.isStocksSuccess = true
            state.isStocksError = false
        })

        .addCase(registerStocks.rejected, (state) => {
            state.isStocksLoading = false
            state.isStocksSuccess = false
            state.isStocksError = true
        })


        
        .addCase(getallStocks.pending, (state) => {
            state.isStocksLoading = true
            state.isStocksSuccess = false
        })

        .addCase(getallStocks.fulfilled, (state, action) => {
            state.isStocksLoading = false
            state.isStocksSuccess = true
            state.isStocksError = false
            state.Stocks = action.payload
        })

        .addCase(getallStocks.rejected, (state) => {
            state.isStocksLoading = false
            state.isStocksError = true
        })


       
        .addCase(Deleteitem.pending, (state) => {
            state.isDeleteitemLoading = true
            state.isDeleteitemSuccess = false
            state.isDeleteitemError = false
        })

        .addCase(Deleteitem.fulfilled, (state, action) => {
            state.isDeleteitemLoading = false
            state.isDeleteitemSuccess = true
            state.DelMessage = action.payload.message
        })

        .addCase(Deleteitem.rejected, (state) => {
            state.isDeleteitemLoading = false
            state.isDeleteitemError = true
        })


       
        .addCase(getItemByName.pending, (state) => {
            state.isGetItemByNameLoading = true;
            state.isGetItemByNameSuccess = false;
            state.isGetItemByNameError = false;
        })

        .addCase(getItemByName.fulfilled, (state, action) => {
            state.isGetItemByNameLoading = false;
            state.isGetItemByNameSuccess = true;
            state.selectedItem = action.payload;
        })

        .addCase(getItemByName.rejected, (state) => {
            state.isGetItemByNameLoading = false;
            state.isGetItemByNameError = true;
        })


        
        .addCase(edititem.pending, (state) => {
            state.isedititemLoading = true;
            state.isedititemSuccess = false;
            state.isedititemError = false;
        })

        .addCase(edititem.fulfilled, (state, action) => {
            state.isedititemLoading = false;
            state.isedititemSuccess = true;
            state.edititem = action.payload
            state.UpdateMessage = action.payload.message
        })

        .addCase(edititem.rejected, (state) => {
            state.isedititemLoading = false;
            state.isedititemError = true;
        })

    }
})


export const { resetRegisterItem } = ItemSlice.actions;
export const { resetDeleteItem } = ItemSlice.actions;
export const { resetUpdateItem } = ItemSlice.actions;

export default ItemSlice.reducer;