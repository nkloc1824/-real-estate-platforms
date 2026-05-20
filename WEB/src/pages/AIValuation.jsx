import { useState } from "react";
import axios from "axios";
import { Header } from "../components/Header";

export default function AIValuation() {

    const [formData, setFormData] = useState({

        area: "",
        floor_count: "",
        frontage_width: "",
        bedroom_count: "",
        bathroom_count: "",

        car_access_score: "",
        interior_score: "",

        district_name: "",
        house_segment: ""

    });

    const [result, setResult] = useState(null);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handlePredict = async () => {

        try {

            const response = await axios.post(
                "http://localhost:5000/predict",
                formData
            );

            setResult(
                response.data.predicted_price
            );

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div>

            <Header />

            <div className="container mt-5">

                <div className="card p-5">

                    <h1>
                        AI House Valuation
                    </h1>

                    <div className="row mt-4">

                        <div className="col-md-6 mb-3">
                            <input
                                name="area"
                                placeholder="Enter Area"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                name="floor_count"
                                placeholder="Enter Floor Count"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                name="frontage_width"
                                placeholder="Enter Frontage Width"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                name="road_width"
                                placeholder="Enter Road Width"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                name="bedroom_count"
                                placeholder="Enter Bedroom Count"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                name="bathroom_count"
                                placeholder="Enter Bathroom Count"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">

                            <select
                                name="car_access_score"
                                className="form-select"
                                onChange={handleChange}
                                defaultValue=""
                            >

                                <option value="" disabled>
                                    Select Road Accessibility
                                </option>

                                <option value="0">
                                    Ngõ nhỏ, xe ô tô khó vào
                                </option>

                                <option value="1">
                                    Ô tô có thể đỗ gần nhà
                                </option>

                                <option value="2">
                                    Đường rộng, ô tô di chuyển thuận tiện
                                </option>

                                <option value="3">
                                    Ô tô vào tận nhà / có gara riêng
                                </option>

                            </select>

                        </div>


                        <div className="col-md-6 mb-3">

                            <select
                                name="interior_score"
                                className="form-select"
                                onChange={handleChange}
                                defaultValue=""
                            >

                                <option value="" disabled>
                                    Select Interior Condition
                                </option>

                                <option value="0">
                                    Nội thất cơ bản
                                </option>

                                <option value="1">
                                    Nhà mới, thiết kế hiện đại
                                </option>

                                <option value="2">
                                    Đầy đủ nội thất, có thể ở ngay
                                </option>

                                <option value="3">
                                    Nội thất cao cấp, trang bị sang trọng
                                </option>

                            </select>

                        </div>

                        <div className="col-md-6 mb-3">

                            <select
                                name="district_name"
                                className="form-select"
                                onChange={handleChange}
                                defaultValue=""
                            >

                                <option value="" disabled>
                                    Select District
                                </option>

                                <option value="Cầu Giấy">Cầu Giấy</option>
                                <option value="Hà Đông">Hà Đông</option>
                                <option value="Nam Từ Liêm">Nam Từ Liêm</option>
                                <option value="Long Biên">Long Biên</option>
                                <option value="Hoàng Mai">Hoàng Mai</option>
                                <option value="Đống Đa">Đống Đa</option>
                                <option value="Thanh Xuân">Thanh Xuân</option>
                                <option value="Tây Hồ">Tây Hồ</option>
                                <option value="Hai Bà Trưng">Hai Bà Trưng</option>
                                <option value="Bắc Từ Liêm">Bắc Từ Liêm</option>
                                <option value="Ba Đình">Ba Đình</option>
                                <option value="Gia Lâm">Gia Lâm</option>
                                <option value="Đông Anh">Đông Anh</option>
                                <option value="Hoài Đức">Hoài Đức</option>
                                <option value="Thanh Trì">Thanh Trì</option>
                                <option value="Quốc Oai">Quốc Oai</option>
                                <option value="Sơn Tây">Sơn Tây</option>
                                <option value="Chương Mỹ">Chương Mỹ</option>
                                <option value="Đan Phượng">Đan Phượng</option>
                                <option value="Sóc Sơn">Sóc Sơn</option>
                                <option value="Thạch Thất">Thạch Thất</option>
                                <option value="Mê Linh">Mê Linh</option>
                                <option value="Hoàn Kiếm">Hoàn Kiếm</option>
                                <option value="Thường Tín">Thường Tín</option>
                                <option value="Thanh Oai">Thanh Oai</option>
                                <option value="Mỹ Đức">Mỹ Đức</option>
                                <option value="Ba Vì">Ba Vì</option>
                                <option value="Phúc Thọ">Phúc Thọ</option>
                                <option value="Ứng Hòa">Ứng Hòa</option>
                                <option value="Phú Xuyên">Phú Xuyên</option>

                            </select>

                        </div>

                        <div className="col-md-6 mb-3">

                            <select
                                name="house_segment"
                                className="form-select"
                                onChange={handleChange}
                                defaultValue=""
                            >

                                <option value="" disabled>
                                    Select House Segment
                                </option>

                                <option value="Nhà trong ngõ/hẻm">
                                    Nhà trong ngõ/hẻm
                                </option>

                                <option value="Nhà mặt phố/Mặt tiền">
                                    Nhà mặt phố/Mặt tiền
                                </option>

                                <option value="Biệt thự/Nhà liền kề">
                                    Biệt thự/Nhà liền kề
                                </option>

                            </select>

                        </div>
                    </div>

                    <button
                        className="btn btn-primary mt-3"
                        onClick={handlePredict}
                    >
                        Predict Price
                    </button>

                    {
                        result && (

                            <div className="alert alert-success mt-4">

                                <h3>
                                    Predicted Price:
                                </h3>

                                <h2>
                                    {Number(result).toLocaleString()} VNĐ
                                </h2>

                            </div>

                        )
                    }
                    <div
                        style={{
                            marginTop: "30px",
                            padding: "20px",
                            borderRadius: "12px",
                            background: "#f8fafc",
                            border: "1px solid #dbe4ee",
                            lineHeight: "1.8"
                        }}
                    >

                        <h4 style={{ marginBottom: "15px" }}>
                            About This AI Valuation
                        </h4>

                        <p>
                            This AI tool is currently designed specifically
                            for the Hanoi real estate market.
                        </p>

                        <p>
                            The estimated price is generated based on
                            market data and property characteristics.

                            Based on testing data, the AI model is able to reflect
                            around 87% of actual market price behavior.

                        </p>

                        <p>
                            On average, the estimated price may differ from
                            the actual market price by around 17%,
                            depending on the property and market conditions.
                        </p>

                        <p>
                            Property prices may still vary depending on factors such as exact location,
                            legal status, interior condition, surrounding infrastructure,
                            negotiation factors, and market fluctuations.
                        </p>

                        <p>
                            Therefore, this result should be used as
                            a reference only. For important buying,
                            selling, or investment decisions,
                            we recommend consulting professional
                            real estate experts.
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}


