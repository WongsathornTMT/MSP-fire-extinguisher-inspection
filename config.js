/* MSP Fire Extinguisher – ตั้งค่าการเชื่อม Microsoft Lists
   แก้เฉพาะค่าในเครื่องหมาย ' ' แล้วกด Commit changes */
window.FE_CONFIG = {
  // HTTP URL จากทริกเกอร์ "When an HTTP request is received" ของ Flow (ว่าง = โหมด LOCAL)
  flowUrl: 'https://defaultd9cd485e39bd4cc995398c97631fbb.71.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/17/workflows/250983db93084504adc1760778aef508/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=A41usots2U19M1HXVWvLl3IFcr0ghZRDvhfZwRniBI4',

  // ต้องตรงกับ Trigger condition ใน Flow
  key: 'MSP-FE-2026',

  // URL โฟลเดอร์ FE_NG_Photos ใน Site EP (ไม่บังคับ – ใช้กับปุ่ม "เปิดรูปเต็ม")
  photoBaseUrl: 'https://toyotaasia.sharepoint.com/sites/EP/POB_Upload3/07_Safety/MSP%20Safety%20Digital/FE_NG_Photos/',

  // ดึงข้อมูลใหม่ทุกกี่วินาที (20–600)
  syncSeconds: 60
};
