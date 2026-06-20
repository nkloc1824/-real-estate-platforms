import { memo, useCallback, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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

export const EditPost = memo(() => {
  const { id } = useParams();
  const navigate = useNavigate();

  const firstName = storage1.getItem("firstName");
  const lastName = storage1.getItem("lastName");
  const phone = storage1.getItem("phone");

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [images, setImages] = useState(null);

  const [postInfo, setPostInfo] = useState({
    id: "",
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
    date: "",
    name_contact: "",
    phone_contact: "",
    link_image: "",
  });

  // =========================
  // FETCH EXISTING POST
  // =========================
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setFetching(true);
        const response = await fetch(`http://localhost:8080/posts/find/${id}`);
        const result = await response.json();
        if (response.ok && result.id) {
          setPostInfo({
            id: result.id || "",
            type: result.type || 2,
            userId: result.userId || 1,
            title: result.title || "",
            description: result.description || "",
            price: result.price || 0,
            images: result.link_image ? [result.link_image] : [],
            province: result.province || "",
            square: result.square || 0,
            direct: result.direct || "",
            bedroom: result.bedroom || 0,
            width: result.width || 0,
            length: result.length || 0,
            juridical: result.juridical || "",
            ward: result.ward || "",
            kitchen: result.kitchen || 0,
            bathroom: result.bathroom || 0,
            floor: result.floor || 0,
            parking: result.parking || 0,
            terrace: result.terrace || 0,
            address: result.address || "",
            date: result.date || "",
            name_contact: result.name_contact || "",
            phone_contact: result.phone_contact || "",
            link_image: result.link_image || "",
          });
        } else {
          alert("Không tìm thấy bài viết!");
          navigate("/home");
        }
      } catch (error) {
        console.error(error);
        alert("Lỗi server khi tải bài viết!");
        navigate("/home");
      } finally {
        setFetching(false);
      }
    };

    if (id) fetchPost();
  }, [id]);

  const changePostInfo = useCallback((keyName, val) => {
    setPostInfo((prev) => ({
      ...prev,
      [keyName]: val,
    }));
  }, []);

  // =========================
  // UPDATE POST
  // =========================
  const handleUpdate = async () => {
    try {
      setLoading(true);

      const response = await fetch("http://localhost:8080/posts/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: postInfo.id,
          type: postInfo.type,
          userId: postInfo.userId,
          title: postInfo.title,
          description: postInfo.description,
          price: postInfo.price,
          square: postInfo.square,
          name_contact: postInfo.name_contact || firstName + " " + lastName,
          phone_contact: postInfo.phone_contact || phone,
          date: postInfo.date,
          direct: postInfo.direct,
          address: postInfo.address,
          floor: postInfo.floor,
          juridical: postInfo.juridical,
          bedroom: postInfo.bedroom,
          length: postInfo.length,
          width: postInfo.width,
          link_image: postInfo.images.length > 0 ? postInfo.images[0] : postInfo.link_image,
          kitchen: postInfo.kitchen,
          parking: postInfo.parking,
          terrace: postInfo.terrace,
        }),
      });

      if (response.ok) {
        alert("Cập nhật bài viết thành công!");
        navigate("/home");
      } else {
        alert("Cập nhật bài viết thất bại!");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi server!");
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
        alert("Vui lòng chọn ảnh!");
        return;
      }

      let urls = [];
      const temp = Object.values(images);

      for await (const item of temp) {
        const imageRef = ref(storage, `images/${Date.now()}_${item.name}`);
        const snapshot = await uploadBytes(imageRef, item);
        const url = await getDownloadURL(snapshot.ref);
        urls.push(url);
      }

      setPostInfo((prev) => ({ ...prev, images: urls }));
      alert("Tải ảnh thành công!");
    } catch (error) {
      console.error(error);
      alert("Tải ảnh thất bại!");
    }
  };

  const chooseFile = (event) => {
    setImages(event.target.files);
  };

  const deleteAllFile = async () => {
    try {
      const toDelete = postInfo.images.filter((url) => url !== postInfo.link_image);
      for await (const item of toDelete) {
        await deleteObject(ref(storage, item));
      }
      setPostInfo((prev) => ({ ...prev, images: [] }));
      alert("Đã xóa ảnh mới!");
    } catch (error) {
      console.error(error);
      alert("Xóa ảnh thất bại!");
    }
  };

  if (fetching) {
    return (
      <div className="main-post d-flex align-items-center justify-content-center" style={{ minHeight: "400px" }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-3">Đang tải bài viết...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="main-post">
      <div className="left-post">
        <label className="text-uppercase">Chỉnh sửa bài viết</label>

        <div className="form-group">
          <TextArea
            type="text"
            placeholder="Nhập tiêu đề ..."
            id="id-title"
            label="Tiêu đề"
            changeTextArea={changePostInfo}
            keyName="title"
            rows="4"
            val={postInfo.title}
          />
        </div>

        <hr />

        <div className="form-group">
          <label>
            Địa chỉ <span className="require">*</span>
          </label>
          <Input
            type="text"
            placeholder="Nhập địa chỉ đầy đủ"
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
              placeholder="Nhập giá"
              id="id-price"
              label="Giá (VNĐ)"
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
              placeholder="Nhập diện tích"
              id="id-acreage"
              label="Diện tích (m2)"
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
              placeholder="Nhập chiều dài"
              id="id-length"
              label="Chiều dài (m)"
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
              placeholder="Nhập chiều rộng"
              id="id-width"
              label="Chiều rộng (m)"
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
              placeholder="Phòng ngủ"
              id="id-bedroom"
              label="Phòng ngủ"
              val={postInfo.bedroom}
              changeInput={changePostInfo}
              keyName="bedroom"
              min="0"
            />
          </div>

          <div className="form-group col-3">
            <Input
              type="number"
              placeholder="Nhà bếp"
              id="id-kitchen"
              label="Nhà bếp"
              val={postInfo.kitchen}
              changeInput={changePostInfo}
              keyName="kitchen"
              min="0"
            />
          </div>

          <div className="form-group col-3">
            <Input
              type="number"
              placeholder="Số tầng"
              id="id-floor"
              label="Số tầng"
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
              label="Bãi đỗ xe"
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
            <label>Pháp lý</label>
            <Select
              defaultValue={postInfo.juridical}
              defaultName={postInfo.juridical || "Tất cả"}
              listItems={data.juridical}
              changeSelect={changePostInfo}
              keyName="juridical"
            />
          </div>

          <div className="form-group col-3">
            <label>Hướng</label>
            <Select
              defaultValue={postInfo.direct}
              defaultName={postInfo.direct || "Tất cả"}
              listItems={data.direct}
              changeSelect={changePostInfo}
              keyName="direct"
            />
          </div>

          <div className="form-group col-3">
            <label>Loại</label>
            <Select
              defaultValue={postInfo.type}
              defaultName={postInfo.type || "Tất cả"}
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
              placeholder="Nhập mô tả ..."
              id="id-description"
              label="Mô tả"
              changeTextArea={changePostInfo}
              keyName="description"
              rows="4"
              val={postInfo.description}
            />
          </div>
        </div>

        <hr />

        <br />

        <div className="d-flex gap-2">
          <button
            className="btn btn-primary"
            onClick={handleUpdate}
            disabled={loading}
          >
            {loading ? "Đang lưu..." : "Lưu thay đổi"}
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
            disabled={loading}
          >
            Hủy
          </button>
        </div>
      </div>

      <div className="right-post">
        <div className="form-group">
          <label htmlFor="id-images">Ảnh đính kèm</label>

          {/* Preview current image */}
          {postInfo.link_image && postInfo.images.length === 0 && (
            <div className="mb-2">
              <p className="text-muted" style={{ fontSize: "12px" }}>Ảnh hiện tại:</p>
              <img
                src={postInfo.link_image}
                alt="current"
                style={{ width: "120px", height: "120px", objectFit: "cover", borderRadius: "8px" }}
              />
            </div>
          )}

          <input
            type="file"
            id="id-images"
            onChange={chooseFile}
            className="form-control mt-2"
            multiple
          />

          {postInfo.images && postInfo.images.map((item, key) => (
            <img
              src={item}
              alt="not-found"
              key={key}
              className="image-post m-2"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
            />
          ))}
        </div>

        <button className="btn btn-primary mt-4" onClick={uploadFile}>
          Tải ảnh lên
        </button>

        <button className="btn btn-danger mt-4 ms-2" onClick={deleteAllFile}>
          Xóa ảnh mới
        </button>
      </div>
    </div>
  );
});
