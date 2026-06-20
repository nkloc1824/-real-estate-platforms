import { memo, useCallback, useState } from "react";
import { Input } from "../../../components/Input";
import { Select } from "../../../components/Select";
import { TextArea } from "../../../components/TextArea";

import { storage } from "../../../firebase";
import { storage1 } from "../../../service/storage";

import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";

import data from "../../../utils/data/data.json";
import ChatBot from "../../ChatBot";

export const MainPost = memo(() => {
  const firstName = storage1.getItem("firstName");
  const lastName = storage1.getItem("lastName");
  const phone = storage1.getItem("phone");
  const userId = storage1.getItem("id"); // actual logged-in user ID

  const [loading, setLoading] = useState(false);

  const [postInfo, setPostInfo] = useState({
    type: 2,
    userId: userId,
    title: "",
    description: "",
    price: 0,
    images: [],
    province: "",
    square: 0,
    direct: "",
    bedroom: 0,
    width: 0,
    length: 0,
    juridical: "",
    ward: "",
    kitchen: 0,
    bathroom: 0,
    floor: 0,
    parking: 0,
    terrace: 0,
    address: "",
  });

  const [images, setImages] = useState(null);

  const changePostInfo = useCallback((keyName, val) => {
    setPostInfo((prev) => {
      return {
        ...prev,
        [keyName]: val,
      };
    });
  }, []);

  // =========================
  // POST
  // =========================
  const handleClose1 = async () => {
    try {
      setLoading(true);

      const currentDate = new Date();

      const day = currentDate
          .getDate()
          .toString()
          .padStart(2, "0");

      const month = (currentDate.getMonth() + 1)
          .toString()
          .padStart(2, "0");

      const year = currentDate.getFullYear();

      const formattedDate = `${day}/${month}/${year}`;

      const response = await fetch(
          "http://localhost:8080/posts/create",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              type: postInfo.type,
              userId: userId,

              title: postInfo.title,
              description: postInfo.description,

              price: postInfo.price,
              square: postInfo.square,

              name_contact: firstName + " " + lastName,
              phone_contact: phone,

              date: formattedDate,

              direct: postInfo.direct,
              address: postInfo.address,

              floor: postInfo.floor,
              juridical: postInfo.juridical,

              bedroom: postInfo.bedroom,
              length: postInfo.length,
              width: postInfo.width,

              link_image:
                  postInfo.images.length > 0
                      ? postInfo.images[0]
                      : "",

              kitchen: postInfo.kitchen,
              parking: postInfo.parking,
              terrace: postInfo.terrace,
            }),
          }
      );

      const result = await response.json();

      console.log(result);

      if (response.ok) {
        alert("Post created successfully!");

        // reset form
        setPostInfo({
          type: 2,
          userId: 1,
          title: "",
          description: "",
          price: 0,
          images: [],
          province: "",
          square: 0,
          direct: "",
          bedroom: 0,
          width: 0,
          length: 0,
          juridical: "",
          ward: "",
          kitchen: 0,
          bathroom: 0,
          floor: 0,
          parking: 0,
          terrace: 0,
          address: "",
        });

        setImages(null);

        // reset input file
        const fileInput =
            document.getElementById("id-images");

        if (fileInput) {
          fileInput.value = "";
        }
      } else {
        alert("Create post failed!");
      }
    } catch (error) {
      console.log(error);
      alert("Server error!");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UPLOAD IMAGE
  // =========================
  const uploadFile = async () => {
    try {
      if (!images || images.length === 0) {
        alert("Please choose image!");
        return;
      }

      let urls = [];

      const temp = Object.values(images);

      for await (const item of temp) {
        const imageRef = ref(
            storage,
            `images/${Date.now()}_${item.name}`
        );

        const snapshot = await uploadBytes(
            imageRef,
            item
        );

        const url = await getDownloadURL(
            snapshot.ref
        );

        urls.push(url);
      }

      // update state
      setPostInfo((prev) => ({
        ...prev,
        images: urls,
      }));

      alert("Upload image success!");
    } catch (error) {
      console.log(error);
      alert("Upload image failed!");
    }
  };

  // =========================
  // CHOOSE FILE
  // =========================
  const chooseFile = (event) => {
    setImages(event.target.files);
  };

  // =========================
  // DELETE IMAGE
  // =========================
  const deleteAllFile = async () => {
    try {
      if (postInfo.images.length === 0) return;

      for await (const item of postInfo.images) {
        await deleteObject(ref(storage, item));
      }

      setPostInfo((prev) => ({
        ...prev,
        images: [],
      }));

      alert("Delete images success!");
    } catch (error) {
      console.log(error);
      alert("Delete images failed!");
    }
  };

  return (
      <>
      <div className="main-post">
        <div className="left-post">
          <label className="text-uppercase">
            real estate posting
          </label>

          <div className="form-group">
            <TextArea
                type="text"
                placeholder="Enter title ..."
                id="id-title"
                label="Title"
                changeTextArea={changePostInfo}
                keyName="title"
                rows="4"
                val={postInfo.title}
            />
          </div>

          <hr />

          <div className="form-group">
            <label>
              Address <span className="require">*</span>
            </label>

            <Input
                type="text"
                placeholder="Enter full address"
                id="id-address"
                label=""
                val={postInfo.address}
                changeInput={changePostInfo}
                keyName="address"
                required={true}
            />
          </div>

          <hr />

          <div className="row">
            <div className="form-group col-3">
              <Input
                  type="number"
                  placeholder="Enter number price"
                  id="id-price"
                  label="Price (VNĐ)"
                  val={postInfo.price}
                  changeInput={changePostInfo}
                  keyName="price"
                  min="0"
                  required={true}
              />
            </div>

            <div className="form-group col-3">
              <Input
                  type="number"
                  placeholder="Enter number Square"
                  id="id-acreage"
                  label="Square (m2)"
                  val={postInfo.square}
                  changeInput={changePostInfo}
                  keyName="square"
                  min="0"
                  required={true}
              />
            </div>

            <div className="form-group col-3">
              <Input
                  type="number"
                  placeholder="Enter number length"
                  id="id-length"
                  label="Length (m)"
                  val={postInfo.length}
                  changeInput={changePostInfo}
                  keyName="length"
                  min="0"
                  required={true}
              />
            </div>

            <div className="form-group col-3">
              <Input
                  type="number"
                  placeholder="Enter number width"
                  id="id-width"
                  label="Width (m)"
                  val={postInfo.width}
                  changeInput={changePostInfo}
                  keyName="width"
                  min="0"
                  required={true}
              />
            </div>
          </div>

          <hr />

          <div className="row">
            <div className="form-group col-3">
              <Input
                  type="number"
                  placeholder="Enter number bedroom"
                  id="id-bedroom"
                  label="Bedroom"
                  val={postInfo.bedroom}
                  changeInput={changePostInfo}
                  keyName="bedroom"
                  min="0"
              />
            </div>

            <div className="form-group col-3">
              <Input
                  type="number"
                  placeholder="Enter number kitchen"
                  id="id-kitchen"
                  label="Kitchen"
                  val={postInfo.kitchen}
                  changeInput={changePostInfo}
                  keyName="kitchen"
                  min="0"
              />
            </div>

            <div className="form-group col-3">
              <Input
                  type="number"
                  placeholder="Enter number floor"
                  id="id-floor"
                  label="Floor"
                  val={postInfo.floor}
                  changeInput={changePostInfo}
                  keyName="floor"
                  min="1"
              />
            </div>

            <div className="form-group col-3">
              <Input
                  type="number"
                  id="id-parking"
                  label="Parking"
                  val={postInfo.parking}
                  changeInput={changePostInfo}
                  keyName="parking"
                  min="0"
              />
            </div>
          </div>

          <hr />

          <div className="row">
            <div className="form-group col-3">
              <label>Juridical</label>

              <Select
                  defaultValue=""
                  defaultName="All"
                  listItems={data.juridical}
                  changeSelect={changePostInfo}
                  keyName="juridical"
              />
            </div>

            <div className="form-group col-3">
              <label>Direction</label>

              <Select
                  defaultValue=""
                  defaultName="All"
                  listItems={data.direct}
                  changeSelect={changePostInfo}
                  keyName="direct"
              />
            </div>

            <div className="form-group col-3">
              <label>Type</label>

              <Select
                  defaultValue=""
                  defaultName="All"
                  listItems={data.type}
                  changeSelect={changePostInfo}
                  keyName="type"
              />
            </div>
          </div>

          <hr />

          <div className="row">
            <div className="form-group">
              <TextArea
                  type="text"
                  placeholder="Enter description ..."
                  id="id-description"
                  label="Description"
                  changeTextArea={changePostInfo}
                  keyName="description"
                  rows="4"
                  val={postInfo.description}
              />
            </div>
          </div>

          <hr />

          <br />

          <button
              className="btn btn-primary"
              onClick={handleClose1}
              disabled={loading}
          >
            {loading ? "Posting..." : "Post"}
          </button>
        </div>

        <div className="right-post">
          <div className="form-group">
            <label htmlFor="id-images">
              Image attached
            </label>

            <input
                type="file"
                id="id-images"
                onChange={chooseFile}
                className="form-control"
                multiple
            />

            {postInfo.images &&
                postInfo.images.map((item, key) => (
                    <img
                        src={item}
                        alt="not-found"
                        key={key}
                        className="image-post m-2"
                        style={{
                          width: "120px",
                          height: "120px",
                          objectFit: "cover",
                        }}
                    />
                ))}
          </div>

          <button
              className="btn btn-primary mt-4"
              onClick={uploadFile}
          >
            Upload
          </button>

          <button
              className="btn btn-danger mt-4"
              onClick={deleteAllFile}
          >
            Delete
          </button>
        </div>
      </div>
      {/* CHATBOT */}
      <ChatBot
      formData={postInfo}
      />
  </>
  );
});