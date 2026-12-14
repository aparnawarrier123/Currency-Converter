import { useState,useRef }from "react";
import{ ToastContainer,toast }from "react-toastify";
import axios from "axios";

function CurrencyConverter()
{
	const rAmt=useRef();

	const[amt,setAmt]=useState("");
	const[msg,setMsg]=useState("");
	const[getting,setGetting]=useState(false);
	const[btnText,setBtnText]=useState("Convert to ₹");

	const hAmt=(event)=>{ setAmt(event.target.value); }

	const convert=(event)=>{ 
		event.preventDefault();

		if(amt==="")
		{
			toast.error("please enter amt",{autoClose:2000});
			setMsg("");
			rAmt.current.focus();
			return;
		}

		let aid=parseFloat(amt);

		let url="https://api.exchangerate-api.com/v4/latest/USD";

		setGetting(true);
		setBtnText("Fetching Live Rates");

		axios.get(url)
			.then((res)=>{
				return new Promise((resolve)=>{
					setTimeout(()=>resolve(res),2000);
				});
			})
			.then((res)=>{
			let DOLLAR=res.data["rates"]["INR"];
			let air=aid*DOLLAR;
			let ans="₹"+air.toFixed(2);
			setMsg(ans);
			setGetting(false);
			setBtnText("Convert to ₹");
		})
		.catch(err=>{
			setMsg("issue"+err);
			setGetting(false);
			setBtnText("Convert to ₹");
		});
	}

	return(
	<>
		<h1>Live Currency Converter App</h1>
		<ToastContainer/>
		<div className="fc">
			<form onSubmit={ convert }>
				<input type="number"
					step="0.01"
					placeholder="Enter Amt in $"
					ref={ rAmt }
					onChange={ hAmt}
				/>
				<br/><br/>
				<input type="submit"
					value={ btnText }
					disabled={ getting }
				/>
			</form>
		</div>
			<h2>{ msg }</h2>
	</>
	);
}
export default CurrencyConverter;

	