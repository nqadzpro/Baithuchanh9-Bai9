/**
 * HỆ THỐNG QUAN TRẮC WEATHERSYNC (LEGACY CODE)
 */
// Dữ liệu API trả về (Lẫn lộn dữ liệu tốt và dữ liệu hỏng)
const sensorData = [
    { id: "S1", temp: 32.5, humidity: 80 },
    { id: "S2", temp: null, humidity: 90 }, // LỖI 1: temp là null
    { id: "S3", temp: 35.1, humidity: 75 },
    { id: "S4", temp: 40.2 }, // LỖI 2: Thiếu object con (ví dụ thiết kế kỳ vọng có .details)
    "Tôi là hacker, tôi gửi chuỗi thay vì object", // LỖI 3: Sai hoàn toàn kiểu dữ liệu
    { id: "S5", temp: 28.0, humidity: 60 }
];

function processWeatherData(dataList) {
    console.log("--- BẮT ĐẦU XỬ LÝ DỮ LIỆU ---");
    if (!Array.isArray(dataList)) {
        throw new Error("Dữ liệu đầu vào là một mảng!");
    }
    dataList.forEach((sensor, index) => {
        try {
            if (typeof sensor !== 'object' || sensor === null) {
                throw new Error("Sensor không phải là object!");
            }//Validation
            sensorId = sensor.id;
            if (typeof sensor.temp !== 'number' || isNaN(sensor.temp)) {
                throw new Error("Nhiệt độ không hợp lệ!");
            }//Validation
            if (sensor.temp > 100 || sensor.temp < -50) {
            throw new Error("Dữ liệu nhiệt độ bất thường!");
            }//Validation
            let formattedTemp = sensor.temp.toFixed(1);
            console.log(`Cảm biến ${sensor.id}: Nhiệt độ là ${formattedTemp}°C`);
        } catch (error) {
            console.error(`Lỗi khi xử lý cảm biến: `,error.message);
        } finally {
            console.log(`Đã quét qua cảm biến ${sensorId}`);
        }
    });// Enror handling 
    console.log("--- HOÀN THÀNH XỬ LÝ DỮ LIỆU ---"); // Dòng này không bao giờ chạy tới
}
processWeatherData(sensorData);