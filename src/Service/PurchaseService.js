import authAxious from "../Config/interceptor";
const API_URL_REGISTER_PURCHASE = '/purchase/CreatePurchase';
const API_GET_ALL_PURCHASE = '/purchase/getallPurchase';
// const API_UPDATE_PURCHASE = '/purchase/UpdatePurchase'
// const API_DELETE_PURCHASE = '/purchase/DeletePurchase'
// const API_GET_PURCHASE_NAME = '/purchase/getPurchaseByName'

const registerPurchase = async(data)=>{
  const responce =await authAxious.post(API_URL_REGISTER_PURCHASE,data)
    return responce.data;
  //   const existingPurchase = JSON.parse(localStorage.getItem("Purchase"))|| [];
  //   existingPurchase.push(data);
  //   localStorage.setItem("Purchase",JSON.stringify(existingPurchase));
  //   return{
  //       success:true,
  //       message:"Purchase registered successfully",
  //       data,
  //   }
  }
  
  const getallPurchase= async()=>{
    // const existingPurchase = await JSON.parse(localStorage.getItem ("Purchase"))|| [];
    // return existingPurchase;
    const responce =await authAxious.get(API_GET_ALL_PURCHASE)
    return responce.data;
  } 

//   const DeletePurchase = async(Purchasename)=>{
//     const responce =await authAxious.delete(`${API_DELETE_PURCHASE}/${Purchasename}`)
//     return responce.data;
//     // const Supplier=await JSON.parse(localStorage.getSupplier('Supplier'))||[];
//     // const updateSupplier=Supplier .filter((Supplier)=>Supplier.Suppliername!==data);
//     // localStorage.setSupplier("Supplier",JSON.stringify(updateSupplier));
//     // return data;
//   }


//   const getPurchaseByName = async (Purchasename) => {
//     const responce =await authAxious.get(`${API_GET_PURCHASE_NAME}/${Purchasename}`)
//     return responce.data;
//     // const Supplier = JSON.parse(localStorage.getItem("Supplier")) || [];
    
//     // const sup = Supplier.find( (s) => s.SupplierName === Itemname );
//     // console.log('sup',sup)
//     // return sup;
// };
 
// const editPurchase = async (Purchasename) => {
//   const responce =await authAxious.put(`${API_UPDATE_PURCHASE}/${Purchasename.Purchasename}`,Purchasename)
//     return responce.data;
//   // const Supplier =
//   //   JSON.parse(localStorage.getItem("Supplier")) || [];

//   // const updateSupplier = Supplier.map((s) =>s.SupplierID  === UpdateSupplier.SupplierID
//   //     ? UpdateSupplier
//   //     : Supplier

//   // );
//   // localStorage.setItem("Supplier",JSON.stringify(updateSupplier));
//   //   return updateSupplier;
// }
  const PurchaseService={
    registerPurchase,
    getallPurchase



  }

  export default PurchaseService;