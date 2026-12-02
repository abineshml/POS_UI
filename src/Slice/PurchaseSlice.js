import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import PurchaseService from '../Service/PurchaseService';


const initialState = {
    isregisterLoading : false,
    isregisterSuccess : false,
    isregisterError : false,
    PurchaseMessage : '',

    isgetPurchaseLoading : false,
    isgetPurchaseSuccess : false,
    isgetPurchaseError : false,
    Purchase: [],

    // isDeletePurchaseLoading : false,
    // isDeletePurchaseSuccess : false,
    // isDeletePurchaseError : false,
    // deletedPurchase:[],

    // isGetPurchaseByNameLoading:false,
    // isGetPurchaseByNameSuccess:false,
    // isGetPurchaseByNameError:false,
    // selectedPurchase:[],

    // iseditPurchaseLoading:false,
    // iseditPurchaseSuccess:false,
    // iseditPurchaseError:false,
} 

export const registerPurchase = createAsyncThunk(
    'Purchase/registerPurchase',
    async(data,thunkAPI)=>{
        try{
            return await PurchaseService.registerPurchase(data)
        }
        catch(error){
            const message=(error.response && error.response.data
                && error.response.data.message) || error.message || error.tostring()
                return thunkAPI.rejectWithValue(message)
        }
    }
)
export const getallPurchase= createAsyncThunk(
 'Purchase/getallPurchase',
    async(thunkAPI)=>{
        try{
            return await PurchaseService.getallPurchase()
        }
        catch (error){
            const message=(error.response && error.response.data
                && error.response.data.message)|| error.message || error.tostring()
            return thunkAPI.rejectWithValue(message)
        }
    }
)
// export const DeletePurchase =createAsyncThunk(
//     'Purchase/DeletePurchase',
//     async(data,thunkAPI)=>{
//         try{
//             return await PurchaseService.DeletePurchase(data)
//         }
//         catch(error){
//             const message=(error.response && error.response.data 
//                 && error.response.data.message) || error.message || error.tostring()

//                 return thunkAPI.rejectWithValue(message)
//         }
//     }
// )

// export const getPurchaseByName =createAsyncThunk(
//     'Purchase/getPurchaseByName',
//     async(name,thunkAPI)=>{
//         try{
//             return await PurchaseService.getPurchaseByName(name)
//         }
//         catch(error){
//             const message=(error.response && error.response.data 
//                 && error.response.data.message) || error.message || error.tostring()

//                 return thunkAPI.rejectWithValue(message)
//         }
//     }
// )

// export const editPurchase = createAsyncThunk(
//   'Purchase/editPurchase',
//   async (Data,thunkAPI) =>{
//     try{console.log('Data',Data)
//       return await PurchaseService.editPurchase(Data);
//     }catch (error){
//      const message=(error.response && error.response.data 
//                 && error.response.data.message) || error.message || error.tostring();

//                 return thunkAPI.rejectWithValue(message);
//     }
//   }
// );


export const PurchaseSlice = createSlice({
    name: 'Purchase',
    initialState,
    reducers: {
       resetRegisterPurchase: (state) => {
            state.isregisterLoading = false
            state.isregisterSuccess = false
            state.isregisterError = false
            state.PurchaseMessage = ''
        },
    },
    extraReducers: (builder) =>{
        builder
        .addCase(registerPurchase.pending,(state) =>{
            state.isregisterLoading= true
        })
        .addCase(registerPurchase.fulfilled,(state,action) =>{
            state.isregisterSuccess=true
            state.isregisterLoading=false
            state.isregisterError=false
            state.PurchaseMessage= action.payload.message
        })
        .addCase(registerPurchase.rejected,(state) =>{
            state.isregisterLoading=false
            state.isregisterError=true
        })
        .addCase(getallPurchase.pending, (state) =>{
            state.isgetPurchaseLoading = true
            state.isgetPurchaseSuccess= false
        })
        .addCase(getallPurchase.fulfilled, (state,action) =>{
            state.isgetPurchaseLoading = false
            state.isgetPurchaseSuccess = true
            state.Purchase= action.payload
        })
        .addCase(getallPurchase.rejected, (state) =>{
          state.isgetPurchaseLoading = false
            state.isgetPurchaseError = true   
        })
        // .addCase(DeletePurchase.pending, (state) => {
    //     state.isDeletePurchaseLoading = true
    //     state.isDeletePurchaseSuccess = false
    //     state.isDeletePurchaseError = false
    //    })
    //    .addCase(DeletePurchase.fulfilled, (state, action) => {
    //     state.isDeletePurchaseLoading = false
    //     state.isDeletePurchaseSuccess = true
      
    //    })
    //    .addCase(DeletePurchase.rejected, (state) => {
    //     state.isDeletePurchaseLoading = false
    //     state.isDeletePurchaseError = true
    //    })
    //    .addCase(getPurchaseByName.pending, (state) => {
    //     state.isgetPurchaseByNameLoading = true;
    //     state.isgetPurchaseByNameSuccess = false;
    //     state.isgetPurchaseByNameError = false;
    //   })
    //   .addCase(getPurchaseByName.fulfilled, (state, action) => {
    //     state.isgetPurchaseByNameLoading = false;
    //     state.isgetPurchaseByNameSuccess = true;
    //     state.selectedPurchase = action.payload;
    //   })
    //   .addCase(getPurchaseByName.rejected, (state) => {
    //     state.isgetPurchaseByNameLoading = false;
    //     state.isgetPurchaseByNameError = true;
    //   })
    //   .addCase(editPurchase.pending, (state) => {
    //     state.iseditPurchaseLoading = true;
    //     state.iseditPurchaseSuccess = false;
    //     state.iseditPurchaseError = false;
    //   })
    //   .addCase(editPurchase.fulfilled, (state, action) => {
    //     state.iseditPurchaseLoading = false;
    //     state.iseditPurchaseSuccess = true;
    //     state.editPurchase = action.payload
    //   })
    //   .addCase(editPurchase.rejected, (state) => {
    //     state.iseditPurchaseLoading = false;
    //     state.iseditPurchaseError = true;
    //   }) 

    }
})
export const { resetRegisterPurchase } = PurchaseSlice.actions;
export default PurchaseSlice.reducer;