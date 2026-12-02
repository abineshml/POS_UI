import authAxious from "../Config/interceptor";

const API_URL_REGISTER_ITEM = '/item/CreateItem';
const API_GET_ALL_ITEM = '/item/getallitem';
const API_UPDATE_ITEM = '/item/UpdateItem';
const API_GET_ITEM_NAME = '/item/getItemByName';
const API_DELETE_ITEM = '/item/Deleteitem';


const registeritem = async (data) => {

    const responce = await authAxious.post(
        API_URL_REGISTER_ITEM,
        data
    );

    return responce.data;

};


const getallitem = async () => {

    const responce = await authAxious.get(
        API_GET_ALL_ITEM
    );

    console.log(
        "GET ALL ITEM API RESPONSE:",
        responce.data
    );

    return responce.data;

};


const Deleteitem = async (Itemname) => {

    const responce = await authAxious.delete(
        `${API_DELETE_ITEM}/${Itemname}`
    );

    return responce.data;

};


const getItemByName = async (ItemName) => {

    const responce = await authAxious.get(
        `${API_GET_ITEM_NAME}/${ItemName}`
    );

    return responce.data;

};


const edititem = async (Itemname) => {

    console.log("Update Item:", Itemname);

    const responce = await authAxious.put(
        `${API_UPDATE_ITEM}/${Itemname.ItemName}`,
        Itemname
    );

    return responce.data;

};


const ItemService = {

    registeritem,
    getallitem,
    Deleteitem,
    getItemByName,
    edititem

};


export default ItemService;