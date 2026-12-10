//pages/Contact.js
import "../index.css"
function Contact() {

return (
    <div>
    <h1>Contact us</h1>
<form id="frmcontact"  method="post" >
    <ul>
    <span>Address</span>
    <span><input type="tet" id="add1"></input></span>
    </ul>
    <ul>
    <span></span>
    <span><input type="text" id="add2"></input></span>
    </ul>
    <ul>
    <span>City</span>
    <span><input type="text" id="city"></input></span>
    </ul>
    <ul>
    <span>Zip</span>
    <span><input type="text" id="zip"></input></span>
    </ul>

    <ul>
    <span>Phone<span>*</span></span>
     <span><input type="text" id="phone"></input></span>
     </ul>
     <ul>
         <span>Email<span>*</span></span>
     <span><input type="email" id="Email"></input></span>
  </ul>
      <ul align="center">

     <span><input type="submit" id="submit" value="Submit" onClick='Javascript:alert("Savd")'></input></span>
  </ul>

</form>
    
   </div> 
   )
}

export default Contact