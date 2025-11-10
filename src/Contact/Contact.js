import React from "react";
import "../Contact/Contact.css";
import msg_icon from '../Assets/assets/msg-icon.png'
import mail_icon from '../Assets/assets/mail-icon.png'
import phone_icon from '../Assets/assets/phone-icon.png'
import location_icon from '../Assets/assets/location-icon.png'

const Contact = () => {


    

    const [result, setResult] = React.useState("");
  
    const onSubmit = async (event) => {
      event.preventDefault();
      setResult("Sending....");
      const formData = new FormData(event.target);
  
      formData.append("access_key", "4ec42730-e87c-45b0-912d-faa171ed4766");
  
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
  
      const data = await response.json();
  
      if (data.success) {
        setResult("Form Submitted Successfully");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    };


  return (
    <div className="contact-container">
      <h2 className="section-title">Contact Me</h2>
    <div className="contact">
      
      <div className="contact-col">
        <h3 className="font">Send a message <img src={msg_icon} alt='' /></h3>
        <p className="font">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet natus
          perferendis laborum nam commodi dolor rem, aut pariatur magnam
          repellendus odio suscipit odit perspiciatis sed, dicta distinctio
          voluptas velit esse.
        </p>
        <ul>
            <li><img src={mail_icon} alt='' className="font"/>vinaykonerureddy@gmail.com</li>
            <li><img src={phone_icon} alt='' className="font"/>+91- 8341121154</li>
            <li><img src={location_icon} alt='' className="font"/>77, multiplex Ave , Bangalore<br/> MA  02319, UnitedStates</li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
            <label>Your Name</label>
            <input type="text" name="name" className="font" placeholder="Enter Your Name" required/>
            <label>Phone Number</label>
            <input type="tel" name="phone" className="font" placeholder="Enter Your Mobile Number" required/>
            <label>Write your message here</label>
            <textarea name="msg" rows='6' className="font" placeholder="Enter Your Message Here" required/>
            <button type="submit" className="submit-btn">Submit Now</button>
        </form>
        <span>{result}</span>
      </div>
    </div>
    </div>
  );
};

export default Contact;
