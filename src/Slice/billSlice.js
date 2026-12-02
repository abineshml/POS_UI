import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import billService from "../Service/billService";


const initialState = {

    isregisterLoading: false,
    isregisterSuccess: false,
    isregisterError: false,
    RegisterMessage: '',

    isgetbillLoading: false,
    isgetbillSuccess: false,
    isgetbillError: false,

    bill: [],

};




export const registerbill = createAsyncThunk(

    'bill/registerbill',

    async (data, thunkAPI) => {

        try {

            return await billService.registerbill(data);

        }

        catch (error) {

            const message =
                error.response?.data?.message ||
                error.message ||
                "Bill Registration Failed";

            return thunkAPI.rejectWithValue(message);

        }

    }

);




export const getallbill = createAsyncThunk(

    'bill/getallbill',

    async (_, thunkAPI) => {

        try {

            const response = await billService.getallbill();

            console.log("GET ALL BILL RESPONSE:", response);

            return response;

        }

        catch (error) {

            const message =
                error.response?.data?.message ||
                error.message ||
                "Failed to Get Bills";

            return thunkAPI.rejectWithValue(message);

        }

    }

);


export const billSlice = createSlice({

    name: 'bill',

    initialState,

    reducers: {

        resetRegister: (state) => {

            state.isregisterError = false;
            state.isregisterLoading = false;
            state.isregisterSuccess = false;
            state.RegisterMessage = '';

        },

    },


    extraReducers: (builder) => {

        builder


        

        .addCase(registerbill.pending, (state) => {

            state.isregisterLoading = true;
            state.isregisterSuccess = false;
            state.isregisterError = false;

        })



        .addCase(registerbill.fulfilled, (state, action) => {

            state.isregisterLoading = false;
            state.isregisterSuccess = true;

            state.RegisterMessage =
                action.payload?.message || "Bill Registered Successfully";

        })


        

        .addCase(registerbill.rejected, (state, action) => {

            state.isregisterLoading = false;
            state.isregisterError = true;

            state.RegisterMessage = action.payload;

        })



        .addCase(getallbill.pending, (state) => {

            state.isgetbillLoading = true;
            state.isgetbillSuccess = false;
            state.isgetbillError = false;

        })


        .addCase(getallbill.fulfilled, (state, action) => {

            state.isgetbillLoading = false;
            state.isgetbillSuccess = true;

            const response = action.payload;

            state.bill = Array.isArray(response)
                ? response
                : response?.data || response?.bills || [];

        })


        

        .addCase(getallbill.rejected, (state, action) => {

            state.isgetbillLoading = false;
            state.isgetbillError = true;

            console.error("GET ALL BILL ERROR:", action.payload);

        });

    }

});


export const { resetRegister } = billSlice.actions;

export default billSlice.reducer;