/* MSP Fire Extinguisher – ตั้งค่าการเชื่อม Microsoft Lists
   แก้เฉพาะค่าในเครื่องหมาย ' ' แล้วกด Commit changes */
window.FE_CONFIG = {
  // HTTP URL จากทริกเกอร์ "When an HTTP request is received" ของ Flow (ว่าง = โหมด LOCAL)
  flowUrl: '',

  // ต้องตรงกับ Trigger condition ใน Flow
  key: 'MSP-FE-2026',

  // URL โฟลเดอร์ FE_NG_Photos ใน Site EP (ไม่บังคับ – ใช้กับปุ่ม "เปิดรูปเต็ม")
  photoBaseUrl: '',

  // ดึงข้อมูลใหม่ทุกกี่วินาที (20–600)
  syncSeconds: 60
};
