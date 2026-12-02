import authAxious from "../Config/interceptor";
const API_URL_REGISTER_SUPPLIER = '/supplier/CreateSupplier'
const API_GET_ALL_SUPPLIER = '/supplier/getallSupplier'
const API_UPDATE_SUPPLIER = '/supplier/UpdateSupplier'
const API_DELETE_SUPPLIER = '/supplier/DeleteSupplier'
const API_GET_SUPPLIER_NAME = '/supplier/getSupplierByName'

const registerSupplier = async(data)=>{
  const response =await authAxious.post(API_URL_REGISTER_SUPPLIER,data)
    return response.data;
    // const existingSupplier = JSON.parse(localStorage.getItem("Supplier"))|| [];
    // existingSupplier.push(data);
    // localStorage.setItem("Supplier",JSON.stringify(existingSupplier));
    // return{
    //     success:true,
    //     message:"Supplier registered successfully",
    //     data,
    // }
  }
  
  const getallSupplier= async()=>{
    // const existingSupplier = await JSON.parse(localStorage.getItem ("Supplier"))|| [];
    // return existingSupplier;
    const response =await authAxious.get(API_GET_ALL_SUPPLIER)
    return response.data;
  } 

  const DeleteSupplier = async(Suppliername)=>{
    const response =await authAxious.delete(`${API_DELETE_SUPPLIER}/${Suppliername}`)
    return response.data;
    // const Supplier=await JSON.parse(localStorage.getSupplier('Supplier'))||[];
    // const updateSupplier=Supplier .filter((Supplier)=>Supplier.Suppliername!==data);
    // localStorage.setSupplier("Supplier",JSON.stringify(updateSupplier));
    // return data;
  }


  const getSupplierByName = async (Suppliername) => {
    const response =await authAxious.get(`${API_GET_SUPPLIER_NAME}/${Suppliername}`)
    return response.data;
    // const Supplier = JSON.parse(localStorage.getItem("Supplier")) || [];
    
    // const sup = Supplier.find( (s) => s.SupplierName === Itemname );
    // console.log('sup',sup)
    // return sup;
};
 
const editSupplier = async (Suppliername) => {
  const response =await authAxious.put(`${API_UPDATE_SUPPLIER}/${Suppliername.SupplierName}`,Suppliername)
    return response.data;
  // const Supplier =
  //   JSON.parse(localStorage.getItem("Supplier")) || [];

  // const updateSupplier = Supplier.map((s) =>s.SupplierID  === UpdateSupplier.SupplierID
  //     ? UpdateSupplier
  //     : Supplier

  // );
  // localStorage.setItem("Supplier",JSON.stringify(updateSupplier));
  //   return updateSupplier;
}
  const SupplierService={
    registerSupplier,
    getallSupplier,
    DeleteSupplier,
    getSupplierByName,
    editSupplier


  }

  export default SupplierService;