import React from "react";
import styles from "./Contact.module.css";
import Button from "../Button/Button";
import {MdMessage} from "react-icons/md";
import { MdLocalPhone } from "react-icons/md";
import { MdMailOutline } from "react-icons/md";
const ContactForm = () => {
  return (
    <section className={styles.container}>
      <div className={styles.contact_form}>
        <div className={styles.top_btn}>
        <Button text="VIA SUPPORT CHAT" icon={<MdMessage fontSize="24px"/>} />
         <Button text="VIA CALL" icon={< MdLocalPhone  fontSize="24px"/>} />
         
      </div>
        <Button 
        isOutline={true}
        text="VIA EMAIL FORM" icon={< MdMailOutline fontSize="24px"/>} />
        <form>
      <div className={styles.form_control}>
         <label htmlFor="name">Name</label>
          <input type="text" name="name"/>
        </div> 
        <div className={styles.form_control}>
         <label htmlFor="email">Email</label>
          <input type="text" name="email"/>
        </div> 
        <div className={styles.form_control}>
         <label htmlFor="text">Text</label>
          <input name="text"/>
        </div> 
        </form>
      </div>
      <div className={styles.contact_image}></div>
    </section>
  );
};

export default ContactForm;
