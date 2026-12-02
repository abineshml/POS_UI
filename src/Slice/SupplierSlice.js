import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import SupplierService from '../Service/SupplierService'


const initialState = {
    isregisterLoading : false,
    isregisterSuccess : false,
    isregisterError : false,
    SubMessage:'',

    isgetSupplierLoading : false,
    isgetSupplierSuccess : false,
    isgetSupplierError : false,
    Supplier: [],

    isDeleteSupplierLoading : false,
    isDeleteSupplierSuccess : false,
    isDeleteSupplierError : false,
    DelSupMessage:'',

    isGetSupplierByNameLoading:false,
    isGetSupplierByNameSuccess:false,
    isGetSupplierByNameError:false,
    selectedSupplier:[],

    iseditSupplierLoading:false,
    iseditSupplierSuccess:false,
    iseditSupplierError:false,
    UpdateMessage:'',
} 

export const registerSupplier = createAsyncThunk(
    'Supplier/registerSupplier',
    async(data,thunkAPI)=>{
        try{
            return await SupplierService.registerSupplier(data)
        }
        catch(error){
            const message=(error.response && error.response.data
                && error.response.data.message) || error.message || error.tostring()
                return thunkAPI.rejectWithValue(message)
        }
    }
)
export const getallSupplier= createAsyncThunk(
 'Supplier/getallSupplier',
    async(thunkAPI)=>{
        try{
            return await SupplierService.getallSupplier()
        }
        catch (error){
            const message=(error.response && error.response.data
                && error.response.data.message)|| error.message || error.tostring()
            return thunkAPI.rejectWithValue(message)
        }
    }
)
export const DeleteSupplier =createAsyncThunk(
    'Supplier/DeleteSupplier',
    async(data,thunkAPI)=>{
        try{
            return await SupplierService.DeleteSupplier(data)
        }
        catch(error){
            const message=(error.response && error.response.data 
                && error.response.data.message) || error.message || error.tostring()

                return thunkAPI.rejectWithValue(message)
        }
    }
)

export const getSupplierByName =createAsyncThunk(
    'Supplier/getSupplierByName',
    async(name,thunkAPI)=>{
        try{
            return await SupplierService.getSupplierByName(name)
        }
        catch(error){
            const message=(error.response && error.response.data 
                && error.response.data.message) || error.message || error.tostring()

                return thunkAPI.rejectWithValue(message)
        }
    }
)

export const editSupplier = createAsyncThunk(
  'Supplier/editSupplier',
  async (Data,thunkAPI) =>{
    try{console.log('Data',Data)
      return await SupplierService.editSupplier(Data);
    }catch (error){
     const message=(error.response && error.response.data 
                && error.response.data.message) || error.message || error.tostring();

                return thunkAPI.rejectWithValue(message);
    }
  }
);


export const SupplierSlice = createSlice({
    name: 'Supplier',
    initialState,
    reducers: {
        resetRegisterSupplier: (state) => {
            state.isregisterLoading = false;
            state.isregisterSuccess = false;
            state.isregisterError = false;
            state.SubMessage = '';
        },
        resetDeleteSupplier : (state) => {
            state.isDeleteSupplierLoading = false;
            state.isDeleteSupplierSuccess = false;
            state.isDeleteSupplierError = false;
            state.DelSupMessage = '';
        },
          resetUpdateSupplier: (state) => {
            state.iseditSupplierLoading = false;
            state.iseditSupplierSuccess = false;
            state.iseditSupplierError = false;
            state.UpdateMessage = '';
        },
        
    },
    extraReducers: (builder) =>{
        builder
        .addCase(registerSupplier.pending,(state) =>{
            state.isregisterLoading= true
        })
        .addCase(registerSupplier.fulfilled,(state,action) =>{
            state.isregisterLoading=false
            state.isregisterSuccess=true
            state.SubMessage= action.payload.message
        })
        .addCase(registerSupplier.rejected,(state) =>{
            state.isregisterLoading=false
            state.isregisterError=true
        })
        .addCase(getallSupplier.pending, (state) =>{
            state.isgetSupplierLoading = true
            state.isgetSupplierSuccess= false
        })
        .addCase(getallSupplier.fulfilled, (state,action) =>{
            state.isgetSupplierLoading = false
            state.isgetSupplierSuccess = true
            state.Supplier= action.payload
        })
        .addCase(getallSupplier.rejected, (state) =>{
          state.isgetSupplierLoading = false
            state.isgetSupplierSupplierError = true   
        })
        .addCase(DeleteSupplier.pending, (state) => {
        state.isDeleteSupplierLoading = true
        state.isDeleteSupplierSuccess = false
        state.isDeleteSupplierError = false
       })
       .addCase(DeleteSupplier.fulfilled, (state, action) => {
        state.isDeleteSupplierLoading = false
        state.isDeleteSupplierSuccess = true
        state.DelSupMessage = action.payload.message
       })
       .addCase(DeleteSupplier.rejected, (state) => {
        state.isDeleteSupplierLoading = false
        state.isDeleteSupplierError = true
       })
       .addCase(getSupplierByName.pending, (state) => {
        state.isgetSupplierByNameLoading = true;
        state.isgetSupplierByNameSuccess = false;
        state.isgetSupplierByNameError = false;
      })
      .addCase(getSupplierByName.fulfilled, (state, action) => {
        state.isgetSupplierByNameLoading = false;
        state.isgetSupplierByNameSuccess = true;
        state.selectedSupplier = action.payload;
      })
      .addCase(getSupplierByName.rejected, (state) => {
        state.isgetSupplierByNameLoading = false;
        state.isgetSupplierByNameError = true;
      })
      .addCase(editSupplier.pending, (state) => {
        state.iseditSupplierLoading = true;
        state.iseditSupplierSuccess = false;
        state.iseditSupplierError = false;
      })
      .addCase(editSupplier.fulfilled, (state, action) => {
        state.iseditSupplierLoading = false;
        state.iseditSupplierSuccess = true;
        state.editSupplier = action.payload;
        state.UpdateMessage = action.payload.message
      })
      .addCase(editSupplier.rejected, (state) => {
        state.iseditSupplierLoading = false;
        state.iseditSupplierError = true;
      }) 

    }
})
export const{ resetRegisterSupplier} = SupplierSlice.actions;
export const{ resetDeleteSupplier} = SupplierSlice.actions;
export const{ resetUpdateSupplier} = SupplierSlice.actions;
export default SupplierSlice.reducer;