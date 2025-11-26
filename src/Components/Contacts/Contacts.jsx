import React from 'react'
import './Contacts.css'
import {MdOutlineMailOutline} from 'react-icons/md'
import {RiMessengerLine} from 'react-icons/ri'
import {BsWhatsapp} from 'react-icons/bs'
import { useRef } from 'react';
import emailjs from '@emailjs/browser';

function Contacts() {
    const form = useRef();
  const sendEmail = (e)=> {
    e.preventDefault();

    emailjs.sendForm(
      process.env.REACT_APP_EMAILJS_SERVICE_ID,
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
      form.current,
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY
    )
    e.target.reset()

  }
 
  return (
    <section id='contacts'>
        <h5>Get In Touch</h5>
        <h2>Contact Me</h2>
        <div className="container contact_container">
          <div className="contact_options">
            <article className="contact_option">
              <MdOutlineMailOutline className='contact_option-icon' />
              <h4>Email</h4>
              <h5>anayak2u@gmail.com</h5>
              <a href="mailto:anayak2u@gmail.com" target="_blank" rel="noreferrer">Send Message</a>

            </article>
            <article className="contact_option">
              <RiMessengerLine  className='contact_option-icon'/>
              <h4>Messenger</h4>
              <h5>anoop</h5>
              <a href="https://m.me/anoopnarayan" target="_blank" rel="noreferrer">Send Message</a>

            </article>
            <article className="contact_option">
              <BsWhatsapp className='contact_option-icon' />
              <h4>WhatsApp</h4>
              <h5>+91 9179-524-069</h5>
              <a href="https://api.whatsapp.com/send?phone=919179524069" target="_blank" rel="noreferrer">Send Message</a>

            </article>
          </div>
          {/* end contacts option*/}
          <form ref={form} onSubmit = {sendEmail}>
            <input type="text" name='name' placeholder='Your Full Name' required />
            <input type="email" name='email' placeholder='Your Email' required />
            <textarea name="message"  rows="7" placeholder='Your Message' required></textarea>
            <button type='submit' className='btn btn-primary'>Send Message</button>

          </form>
        </div>



    </section>
  )
}

export default Contacts