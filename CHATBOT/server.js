import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// =========================================
// OPENAI
// =========================================

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// =========================================
// CHAT API
// =========================================

app.post("/api/chat", async (req, res) => {

    try {

        const {
            message,
            formData
        } = req.body;

        const completion =
            await client.chat.completions.create({

                model: "gpt-4.1-mini",

                messages: [

                    {
                        role: "system",
                        content: `

                        Người dùng yêu cầu:
                        
                        ${message}
                        
                        Thông tin căn nhà:
                        
                        - Tiêu đề: ${formData?.title || ""}
                        - Địa chỉ: ${formData?.address || ""}
                        - Giá: ${formData?.price || ""}
                        - Diện tích: ${formData?.square || ""}
                        - Chiều dài: ${formData?.length || ""}
                        - Chiều rộng: ${formData?.width || ""}
                        - Phòng ngủ: ${formData?.bedroom || ""}
                        - Số tầng: ${formData?.floor || ""}
                        - Hướng: ${formData?.direct || ""}
                        - Pháp lý: ${formData?.juridical || ""}
                        
                        Yêu cầu:

                            - viết tiêu đề và mô tả chuyên nghiệp
                            - chỉ sử dụng đúng thông tin được cung cấp
                            - KHÔNG tự suy diễn
                            - KHÔNG bịa:
                              + vị trí đẹp
                              + gần trường học
                              + an ninh
                              + đầu tư sinh lời
                              + nội thất
                              + tiện ích
                              + pháp lý
                            - nếu thiếu dữ liệu thì bỏ qua
                            - văn phong tự nhiên
                            - mô tả khoảng 80-120 từ
                            - dễ đọc
                            - không spam quảng cáo
                            - xuống dòng rõ ràng
                            - tách riêng: Tiêu đề và Mô tả
                            `,
                    },

                    {
                        role: "user",
                        content: message,
                    },
                ],
            });

        res.json({
            reply:
            completion
                .choices[0]
                .message.content,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "AI Error",
        });
    }
});

// =========================================
// RUN SERVER
// =========================================

app.listen(4000, () => {

    console.log(
        "AI Server running at port 4000"
    );
});