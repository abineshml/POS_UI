// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import { registeritem,getallitem, Deleteitem, resetRegisterItem } from "../Slice/ItemSlice";
// import '../App.css'



// export default function ItemEntry(){
//    const navigate= useNavigate();

//    const dispatch = useDispatch();



//     const [formdata,setformdata] =useState({
//         ItemCode:'',
//         ItemName:'',
//         ItemPrice:'',
//         MinimumQuantity:'',
//         ItemUnit:'',
//       AvailableQuantity : '0'
//     });

//       const { RegMessage, isregisterSuccess } = useSelector((state) => state.Items)
     
//       const {ItemCode,ItemName,ItemPrice,MinimumQuantity,ItemUnit,AvailableQuantity }=formdata;

//       const onchange = (e) => {

//     setformdata((prevState) => ({
//       ...prevState,
//       [e.target.name]: e.target.value
//     }))
//   }

//     const onsubmit =(e)=>{
//         e.preventDefault();

//         const data ={ItemCode,ItemName,ItemPrice,MinimumQuantity,ItemUnit,AvailableQuantity }
//         console.log(data)

//         if(!ItemName){
//             toast.error("Enter name...")
//             return
//         }
//         else{

//         dispatch(registeritem(data))
//     // toast.success("Registed Successfully ")
//     dispatch(getallitem())

  
//     }}
//      const itemdelete = (deleteName) => {
//       dispatch(Deleteitem(deleteName))
//      }


//     useEffect(() => {
//     dispatch(getallitem())
// }, [ dispatch])


// useEffect(() => {

//   if(isregisterSuccess && RegMessage) {
//     toast.success(RegMessage);
//       navigate('/ItemRegister')

//     dispatch(resetRegisterItem());

//      dispatch(getallitem())
//   }
// })

// const back =()=>{
//   navigate('/ItemRegister')
// }

//     return(<>
//     <form onSubmit={onsubmit}>
//     <div className="mydesign">
//     <h1 className="styleitem"style={{marginLeft:100}}>Add Item</h1>
    
//       <div className="col-md-3" style={{marginLeft:150,width:400}}>
//         <div >
//         <label htmlFor="ItemCode">ItemCode </label><br />
//         <input type="text" id="ItemCode" name="ItemCode" className="form-control border border-dark" onChange={onchange}/>
//         </div>
//     </div>
    
//       <div className="col-md-3"style={{marginLeft:150,width:400}} >
//         <div>
//         <label htmlFor="ItemName">ItemName</label>
//         <input type="text" id="ItemName" name="ItemName" className="form-control border border-dark" onChange={onchange}/>
//         </div>
//     </div>

//       <div className="col-md-3"style={{marginLeft:150,width:400}} >
//         <div>
//         <label htmlFor="ItemPrice">ItemPrice</label>
//         <input type="text" id="ItemPrice" name="ItemPrice" className="form-control border border-dark" onChange={onchange}/>
//         </div>
//     </div>

//      <div className="col-md-3"style={{marginLeft:150,width:400}} >
//         <div>
//         <label htmlFor="MinimumQuantity">MinimumQuantity</label>
//         <input type="text" id="MinimumQuantity" name="MinimumQuantity" className="form-control border border-dark" onChange={onchange}/>
//         </div>
//     </div>

//        <div className="col-md-3"style={{marginLeft:150,width:400}} >
//         <div>
//         <label htmlFor="ItemUnit">ItemUnit</label>
//         <input type="text" id="ItemUnit" name="ItemUnit" className="form-control border border-dark"onChange={onchange}/>
//         </div>
//     </div><br />
//    <button className='btn btn-outline-success'style={{marginLeft:150,width:90}} type="submit">submit</button>
//    {/* <button className='btn btn-outline-danger'style={{marginLeft:240}}type="button">cancel</button> */}
//    <button className='btn btn-outline-danger'style={{marginLeft:220,width:90}}type="button" onClick={back}>cancel</button>
//     </div>
            

//     </form>
//     </>)
// }


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  registeritem,
  getallitem,
  resetRegisterItem
} from "../Slice/ItemSlice";

import "../App.css";

export default function ItemEntry() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formdata, setformdata] = useState({
    ItemCode: "",
    ItemName: "",
    ItemPrice: "",
    MinimumQuantity: "",
    ItemUnit: "",
    AvailableQuantity: "0"
  });

  const { RegMessage, isregisterSuccess } = useSelector(
    (state) => state.Items
  );

  const {
    ItemCode,
    ItemName,
    ItemPrice,
    MinimumQuantity,
    ItemUnit,
    AvailableQuantity
  } = formdata;

  const onchange = (e) => {
    setformdata((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
  };

  const onsubmit = (e) => {
    e.preventDefault();

    if (!ItemCode.trim()) {
      toast.error("Enter item code");
      return;
    }

    if (!ItemName.trim()) {
      toast.error("Enter item name");
      return;
    }

    if (ItemPrice === "" || Number(ItemPrice) < 0) {
      toast.error("Enter a valid item price");
      return;
    }

    if (
      MinimumQuantity === "" ||
      Number(MinimumQuantity) < 0
    ) {
      toast.error("Enter a valid minimum quantity");
      return;
    }

    if (!ItemUnit.trim()) {
      toast.error("Enter item unit");
      return;
    }

    const data = {
      ItemCode,
      ItemName,
      ItemPrice,
      MinimumQuantity,
      ItemUnit,
      AvailableQuantity
    };

    dispatch(registeritem(data));
  };

  useEffect(() => {
    dispatch(getallitem());
  }, [dispatch]);

  useEffect(() => {
    if (isregisterSuccess && RegMessage) {
      toast.success(RegMessage);

      dispatch(resetRegisterItem());
      dispatch(getallitem());

      navigate("/ItemRegister");
    }
  }, [
    isregisterSuccess,
    RegMessage,
    dispatch,
    navigate
  ]);

  const back = () => {
    navigate("/ItemRegister");
  };

  return (
    <div className="item-entry-page">
      <form className="mydesign" onSubmit={onsubmit}>
        <h1 className="styleitem">Add Item</h1>

        <div className="item-form-group">
          <label htmlFor="ItemCode">ItemCode</label>
          <input
            type="text"
            id="ItemCode"
            name="ItemCode"
            className="form-control"
            value={ItemCode}
            onChange={onchange}
          />
        </div>

        <div className="item-form-group">
          <label htmlFor="ItemName">ItemName</label>
          <input
            type="text"
            id="ItemName"
            name="ItemName"
            className="form-control"
            value={ItemName}
            onChange={onchange}
          />
        </div>

        <div className="item-form-group">
          <label htmlFor="ItemPrice">ItemPrice</label>
          <input
            type="number"
            id="ItemPrice"
            name="ItemPrice"
            className="form-control"
            min="0"
            step="0.01"
            value={ItemPrice}
            onChange={onchange}
          />
        </div>

        <div className="item-form-group">
          <label htmlFor="MinimumQuantity">
            MinimumQuantity
          </label>
          <input
            type="number"
            id="MinimumQuantity"
            name="MinimumQuantity"
            className="form-control"
            min="0"
            step="1"
            value={MinimumQuantity}
            onChange={onchange}
          />
        </div>

        <div className="item-form-group">
          <label htmlFor="ItemUnit">ItemUnit</label>
          <input
            type="text"
            id="ItemUnit"
            name="ItemUnit"
            className="form-control"
            value={ItemUnit}
            onChange={onchange}
          />
        </div>

        <div className="item-form-actions">
          <button
            className="btn btn-outline-success"
            type="submit"
          >
            Submit
          </button>

          <button
            className="btn btn-outline-danger"
            type="button"
            onClick={back}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

