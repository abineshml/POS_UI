import authAxious from "../../src/Config/interceptor"

const API_UPDATE_STOCK= '/stock/UpdateStock'


const editstock = async (ItemCode) => {

  const response= await authAxious.post(`${API_UPDATE_STOCK}/${ItemCode.ItemCode}`,ItemCode)
   return response.data
} 

const stocksservice={
    editstock

}
export default stocksservice