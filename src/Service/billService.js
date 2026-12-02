
import authAxious from "../Config/interceptor";

const API_URL_REGISTER_BILL = '/bill/CreateBill';
const API_GET_ALL_BILL = '/bill/GetAllBill';

const registerbill = async (data) => {
    const responce = await authAxious.post(
        API_URL_REGISTER_BILL,
        data
    );

    return responce.data;
};

const getallbill = async () => {
    const responce = await authAxious.get(
        API_GET_ALL_BILL
    );

    console.log("GET ALL BILL RESPONSE:", responce.data);

    return responce.data;
};

const billService = {
    registerbill,
    getallbill,
};

export default billService;
