'use client';

import classes from './image-picker.module.css';
import { useState, useRef } from 'react';
import Image from 'next/image';

function ImagePicker({label, name}) {
  const [pickedImage, setPickedImage] = useState();
  const imageInput = useRef();

  function handleButtonClick() {
    imageInput.current.click();
  }

  function handleImageChange(event) {
    const file = event.target.files[0];
    if (!file) {
      setPickedImage(null);
      return;
    }
    const fileReader = new FileReader();
    fileReader.onload = function() {
      setPickedImage(fileReader.result);
    }
    fileReader.readAsDataURL(file);
  }

  return (
      <div className={classes.picker}>
        <label htmlFor={name}>{label}</label>
        <div className={classes.controls}>
          <div className={classes.preview}>
            {!pickedImage && <p>No image picked yet.</p>}
            {pickedImage && <Image src={pickedImage} alt="Picked" fill />}
          </div>
          <input 
            className={classes.input} 
            type="file" id={name} 
            accept="image/png, image/jpeg" 
            ref={imageInput}
            name={name}
            onChange={handleImageChange}
            required/>
          <button className={classes.button} type="button" onClick={handleButtonClick}>Choose Image</button>
        </div>
      </div>
  );
}

export default ImagePicker;