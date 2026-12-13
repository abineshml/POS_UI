// import { useDispatch, useSelector} from "react-redux";
// import { Navigate, useNavigate } from "react-router-dom";
// import {getallitem} from "../Slice/ItemSlice.js"
// import { useEffect, useState } from "react";
// import { editstock, reseteditstock } from "../Slice/stocksslice.js";
// import { toast } from "react-toastify";
// export default function Sales(){
//     const navigate=useNavigate();
//   const dispatch=useDispatch();

//   const {Item,isgetallitemsLoading,isgetallitemsSuccess}=useSelector((state)=>state.Items)

//   const {editstockSucceesMessage,iseditstocksuccess,}=useSelector((state)=>state.stocks)


//   const [formdata , setFormData]= useState({
//     ItemCode :'',
//     MinimumQuantity:'',
//     AvailableQuantity:''
//   })

//   const onchange = (e) => {
//     setFormData((prevState) => ({
//       ...prevState,
//       [e.target.name]: e.target.value
//     }))
//   }
// const {ItemCode,MinimumQuantity,AvailableQuantity}=formdata;

//   const onsubmit = (e) => {
//     e.preventDefault();

//     if(ItemCode === '' || MinimumQuantity === '' || AvailableQuantity === '' ){
//       toast.error("Please fill all the fields")
//       return;
//     }

//     const data = { ItemCode, MinimumQuantity, AvailableQuantity };
//     console.log('data', data);
//     dispatch(editstock(data));
     
//   }

//        useEffect(()=>{
//     //     if(!isgetallitemsLoading && !isgetallitemsSuccess){
//     dispatch(getallitem())

//         // }
//   },[dispatch])


//     useEffect(()=>{
      
// if(iseditstocksuccess && editstockSucceesMessage){
//   toast.success(editstockSucceesMessage)
//   dispatch(reseteditstock())
//     dispatch(getallitem())
//   // dispatch(getallitems())
// }
//     },[dispatch,iseditstocksuccess,editstockSucceesMessage])


//   const [timeFilter, setTimeFilter] = useState('7days');

//  const datasets = {
//     '7days': {
//       maxVal: 5000,
//       bars: [
//         { label: '11 mar', value: 4650 },
//         { label: '12 mar', value: 2000 },
//         { label: '13 mar', value: 600 },
//         { label: '14 mar', value: 3800 },
//         { label: '15 mar', value: 2250 },
//         { label: '16 mar', value: 4500 },
//         { label: '17 mar', value: 3100 },
//       ]
//     },
//     '2months': {
//       maxVal: 10000,
//       bars: [
//         { label: 'Week 1', value: 7200 },
//         { label: 'Week 2', value: 4500 },
//         { label: 'Week 3', value: 8900 },
//         { label: 'Week 4', value: 6400 },
//         { label: 'Week 5', value: 9100 },
//         { label: 'Week 6', value: 5300 },
//         { label: 'Week 7', value: 8100 },
//       ]
//     },
//     '1year': {
//       maxVal: 50000,
//       bars: [
//         { label: 'Jan', value: 32000 },
//         { label: 'Feb', value: 41000 },
//         { label: 'Mar', value: 28000 },
//         { label: 'Apr', value: 46000 },
//         { label: 'May', value: 39000 },
//         { label: 'Jun', value: 48000 },
//         { label: 'Jul', value: 44000 },
//       ]
//     }
//   };

//   const currentData = datasets[timeFilter];
//      return(<>
  
//       <h1 className="styleitem">Sales</h1>

// <br /><div style={{ padding: '40px 60px', fontFamily: 'Inter, sans-serif', background: '#ffffff', minHeight: '100vh', width: '90vw', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
//         * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', sans-serif; }
        
//         .graph-page { width: 100%; max-width: 1400px; margin: 0 auto; display: flex; flex-direction: column; gap: 40px; flex: 1; }
        
//         .graph-header { display: flex; flex-direction: column; gap: 20px; justify-content: space-between; align-items: flex-start; }
//         @media(min-width: 640px) { .graph-header { flex-direction: row; align-items: center; } }
        
//         .title { font-size: 36px; font-weight: 500; color: #111827; text-transform: lowercase; letter-spacing: -0.025em; }
        
//         .filter-group { display: inline-flex; background: #ffffff; padding: 4px; border-radius: 12px; gap: 6px; }
//         .filter-btn { padding: 12px 24px; border-radius: 10px; background: #ffffff; border: 1px solid #e5e7eb; cursor: pointer; color: #9ca3af; font-size: 14px; font-weight: 400; transition: all 0.2s; box-shadow: 0 1px 3px rgba(0,0,0,0.02); }
//         .filter-btn:hover { color: #4b5563; border-color: #d1d5db; }
//         .filter-btn.active { background: #ffffff; border-color: #d1d5db; color: #374151; font-weight: 500; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
        
//         .graph-container { background: #ffffff; flex: 1; min-height: 480px; display: flex; position: relative; width: 100%; border-bottom: 1px solid #9ca3af; padding-bottom: 8px; }
        
//         .y-axis { display: flex; flex-direction: column; justify-content: space-between; padding-right: 16px; color: #9ca3af; font-size: 13px; font-weight: 400; text-align: right; width: 60px; height: 100%; position: absolute; left: 0; top: 0; bottom: 0; }
        
//         .grid-area { position: absolute; left: 60px; right: 0; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: space-between; pointer-events: none; }
//         .grid-line { border-bottom: 1px dotted #d1d5db; width: 100%; }
        
//         .bars-area { position: absolute; left: 60px; right: 0; top: 0; bottom: 0; display: flex; justify-content: space-between; align-items: flex-end; padding: 0 24px; }
        
//         .bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; position: relative; margin: 0 8px; height: 100%; }
        
//         /* Background column highlight stripe */
//         .bar-col::before { content: ''; position: absolute; top: 0; bottom: 0; left: 0; right: 0; background: #f8fafc; z-index: 1; border-left: 1px dotted #e2e8f0; border-right: 1px dotted #e2e8f0; opacity: 0.6; }
        
//         .bar { width: 100%; max-width: 75px; background: #a78bfa; border-top-left-radius: 4px; border-top-right-radius: 4px; z-index: 2; transition: height 0.3s ease; }
//         .bar:hover { background: #8b5cf6; }
        
//         .x-label { position: absolute; bottom: -36px; font-size: 14px; font-weight: 400; color: #4b5563; white-space: nowrap; z-index: 3; }
        
//         .legend-row { display: flex; align-items: center; gap: 8px; justify-content: center; margin-top: 20px; font-size: 14px; color: #374151; font-weight: 500; }
//         .legend-dot { width: 12px; height: 12px; background: #8b5cf6; border-radius: 2px; }
//       `}</style>

//       <div className="graph-page">
//         <div className="graph-header">
//           <h1 className="title">sales</h1>
//           <div className="filter-group">
//             {[
//               { id: '7days', label: 'last 7 days' },
//               { id: '2months', label: 'last to months' },
//               { id: '1year', label: 'last 1 year' }
//             ].map((filter) => (
//               <button
//                 key={filter.id}
//                 onClick={() => setTimeFilter(filter.id)}
//                 className={`filter-btn ${timeFilter === filter.id ? 'active' : ''}`}
//               >
//                 {filter.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div style={{ position: 'relative', flex: 1, minHeight: '450px', marginTop: '20px' }}>
          
//           <div className="y-axis">
//             <span>{currentData.maxVal}</span>
//             <span>{currentData.maxVal * 0.8}</span>
//             <span>{currentData.maxVal * 0.6}</span>
//             <span>{currentData.maxVal * 0.4}</span>
//             <span>{currentData.maxVal * 0.2}</span>
//             <span>0</span>
//           </div>

          
//           <div className="grid-area">
//             <div className="grid-line"></div>
//             <div className="grid-line"></div>
//             <div className="grid-line"></div>
//             <div className="grid-line"></div>
//             <div className="grid-line"></div>
//             <div className="grid-line"></div>
//           </div>

          
//           <div className="bars-area">
//             {currentData.bars.map((item, index) => {
//               const heightPercent = (item.value / currentData.maxVal) * 100;
//               return (
//                 <div key={index} className="bar-col">
//                   <div style={{ height: `${heightPercent}%` }} className="bar"></div>
//                   <span className="x-label">{item.label}</span>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         <div className="legend-row">
//           <div className="legend-dot"></div>
//           <span>2026</span>
//         </div>
//       </div>
//     </div>




// <h3 className="styleitem">Stocks Projection</h3>

// <div className="row gap-3">
//   {Item?.map((i) => (
// <div className="card"> 
//   <div className="card-header d-flex justify-content-between">
//     {i.ItemName}

// <div className='d-grid gap-2 d-md-flex justify-content-md-end'>
//      <div style={{marginRight:10}}>{(parseInt(i.AvailableQuantity)?? 0) === 0 ? (
//                                             <span className="text-danger fw-bold">Out of stock</span>
//                                              ) : (
//                                             <span className="text-success fw-bold">Stocks Available</span>
//                                             )}
// </div>
        
//     </div></div>
  
  
//       <div className="card-body">
//         <div className='row'>
//           <div className='col-3'>
//             Item Code <br />
//              {i.ItemCode} 
//           </div><div className='col-3'>
//             Current Stocks <br />
//             {i.AvailableQuantity ?? 0} 
//           </div><div className='col-3'>
//             Recommended Stocks<br />
//             {i.MinimumQuantity}
//           </div>
//          <button className='btn btn-success col-3' style={{height:40,width:200}}  type='submit'>Place Order</button>
//         </div>
//       </div> 
// </div>
// ))}
//   </div>



// <div
//   className="modal fade"
//   id="exampleModal"
//   tabIndex="-1"
//   aria-labelledby="exampleModalLabel"
//   aria-hidden="true"
// >
//   <div className="modal-dialog">
//     <form onSubmit={onsubmit}>
//       <div className="modal-content">

//         <div className="modal-header">
//           <h5 className="modal-title" id="exampleModalLabel">
//             Update Stocks
//           </h5>

//           <button
//             type="button"
//             className="btn-close"
//             data-bs-dismiss="modal"
//             aria-label="Close"
//           ></button>
//         </div>

//         <div className="modal-body">

//           <label htmlFor="ItemCode">
//             Item Code{" "}
//             <span style={{ color: "#ff0000" }}>*</span>
//           </label>

//           <input
//             type="text"
//             id="ItemCode"
//             name="ItemCode"
//             className="form-control border border-success"
//             disabled
//             value={formdata?.ItemCode || ""}
//             onChange={onchange}
//           />

//           <label htmlFor="MinimumQuantity">
//             Minimum Quantity{" "}
//             <span style={{ color: "#ff0000" }}>*</span>
//           </label>

//           <input
//             type="text"
//             id="MinimumQuantity"
//             name="MinimumQuantity"
//             className="form-control border border-success"
//             disabled
//             value={formdata?.MinimumQuantity || ""}
//             onChange={onchange}
//           />

//           <label htmlFor="AvailableQuantity">
//             Available Quantity
//           </label>

//           <input
//             type="number"
//             id="AvailableQuantity"
//             name="AvailableQuantity"
//             className="form-control border border-success"
//             placeholder="Enter Available Quantity"
//             onChange={onchange}
//           />

//         </div>

//         <div className="modal-footer">

//           <button
//             type="button"
//             className="btn btn-secondary"
//             data-bs-dismiss="modal"
//           >
//             Close
//           </button>

//           <button
//             type="button"
//             className="btn btn-primary"
//             data-bs-dismiss="modal"
//            onClick={onsubmit}
//           >
//             Update
//           </button>

//         </div>

//       </div>
//     </form>
//   </div>
// </div>

    

//     </>)
// }