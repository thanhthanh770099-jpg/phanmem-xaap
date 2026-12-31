import React from 'react';
import styles from './QRCodePage.module.css';
import { 
  Landmark, ShieldCheck, MessageSquare, 
  CreditCard, Smartphone, Users, 
  Shield, Star, Heart, Users as UsersIcon, Shield as ShieldIcon, Activity, Phone, Printer
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import MasterQRPoster from './MasterQRPoster';

// Tạm ẩn thẻ QR Phản ánh - Kiến nghị (bật thành true khi triển khai giai đoạn sau)
const SHOW_FEEDBACK_QR = false;

const QRCodeCard = ({ title, description, icon: Icon, imageSrc, color, qrValue, phoneInfo }) => (
  <div className={styles.qrCard} style={{ borderColor: color }}>
    {imageSrc ? (
      <div className={styles.iconImageWrapper}>
        <img src={imageSrc} alt={title} className={styles.iconImage} />
      </div>
    ) : (
      <div className={styles.iconCircle} style={{ backgroundColor: color }}>
        <Icon size={28} color="white" />
      </div>
    )}
    <h3 className={styles.cardTitle} style={{ color: color }}>{title}</h3>
    <div className={styles.qrWrapper}>
      {qrValue ? (
        <QRCodeSVG value={qrValue} size={130} level="M" />
      ) : (
        <div className={styles.qrPlaceholder}>N/A</div>
      )}
    </div>
    {phoneInfo && (
      <div className={styles.phoneBadge}>
        <div className={styles.phoneBadgeLabel}>{phoneInfo.label}</div>
        <a 
          href={`tel:${phoneInfo.numberRaw || phoneInfo.number.replace(/\./g, '')}`} 
          className={styles.phoneBadgeNumber}
          title="Bấm để gọi điện"
        >
          <Phone size={13} style={{ marginRight: '4px' }} />
          <span>{phoneInfo.number}</span>
        </a>
      </div>
    )}
    {description && <p className={styles.cardDesc}>{description}</p>}
  </div>
);

const QRCodePage = () => {
  return (
    <div className={styles.pageWrapper}>
      <div className={styles.posterContainer}>
        
        {/* Header Section */}
        <div className={styles.posterHeader}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
            <Star size={40} color="#dc2626" fill="#dc2626" />
            <h2 className={styles.orgTitle}>ỦY BAN NHÂN DÂN XÃ CHÂU THÀNH</h2>
            <Star size={40} color="#dc2626" fill="#dc2626" />
          </div>
          <h1 className={styles.mainTitle}>ẤP THÔNG MINH</h1>
          <div className={styles.pillBanner}>
            QUÉT QR ĐỂ KẾT NỐI - TIỆN ÍCH TRONG TẦM TAY
          </div>
          <p className={styles.slogan}>
            🌿 CÔNG NGHỆ SỐ - KẾT NỐI NGƯỜI DÂN - XÂY DỰNG ẤP VĂN MINH, HIỆN ĐẠI 🌿
          </p>
        </div>

        {/* QR Code Grid */}
        <div className={styles.qrGrid}>
          <QRCodeCard 
            title="CỔNG DỊCH VỤ CÔNG QUỐC GIA" 
            description="Thực hiện thủ tục hành chính mọi lúc, mọi nơi"
            icon={Landmark}
            color="#c2410c"
            qrValue={`${window.location.origin}/huong-dan-chung-thuc-ban-sao`}
          />
          <QRCodeCard 
            title="HƯỚNG DẪN TÍCH HỢP CÁC LOẠI GIẤY TỜ TRÊN VNeID" 
            description="Hướng dẫn từng bước tích hợp giấy tờ cá nhân lên ứng dụng VNeID, dễ làm, làm được ngay."
            imageSrc="/images/vneid.png"
            color="#16a34a"
            qrValue={`${window.location.origin}/huong-dan-tich-hop-giay-to`}
          />
          <QRCodeCard 
            title="THANH TOÁN KHÔNG DÙNG TIỀN MẶT" 
            description="Thanh toán hóa đơn, học phí, viện phí, phí dịch vụ công..."
            imageSrc="/images/thanh-toan.png"
            color="#9333ea"
            qrValue={`${window.location.origin}/huong-dan-thanh-toan`}
          />
          <QRCodeCard 
            title="PHẢN ÁNH KIẾN NGHỊ CỦA NGƯỜI DÂN QUA SMART VĨNH LONG" 
            description="Cài đặt và sử dụng các tiện ích đô thị thông minh"
            imageSrc="/images/smart.png"
            color="#0284c7"
            qrValue={`${window.location.origin}/huong-dan-smart-vinh-long`}
          />
          <QRCodeCard 
            title="THÔNG TIN BÍ THƯ VÀ TRƯỞNG BAN NHÂN DÂN CÁC ẤP" 
            description="Cập nhật thông tin lãnh đạo, thông báo mới nhất của ấp"
            icon={Users}
            color="#059669"
            qrValue={`${window.location.origin}/danh-sach-lanh-dao`}
          />
          <QRCodeCard 
            title="AN NINH TRẬT TỰ" 
            description="Quét mã tra cứu danh sách Tổ bảo vệ ANTT cơ sở các ấp"
            icon={Shield}
            color="#dc2626"
            qrValue={`${window.location.origin}/an-ninh`}
            phoneInfo={{
              label: 'Trực ban Công an xã Châu Thành:',
              number: '02943.872.064',
              numberRaw: '02943872064'
            }}
          />
          <QRCodeCard 
            title="TRA CỨU BẢO HIỂM Y TẾ" 
            description="Tra cứu nhanh thời hạn sử dụng thẻ Bảo hiểm Y tế"
            icon={Activity}
            color="#2563eb"
            qrValue={`${window.location.origin}/huong-dan-tra-cuu-bhyt`}
          />
          <QRCodeCard 
            title="VIETTEL TAMMI - UBND XÃ CHÂU THÀNH" 
            description="Kênh thông tin, tương tác trực tuyến với UBND xã Châu Thành trên Tammi"
            imageSrc="/images/tammi.png"
            color="#e11d48"
            qrValue="https://tammi.vn/oa-wall-info?oaId=260820153296"
          />
        </div>

        {/* Footer Section */}
        <div className={styles.posterFooter}>
          <div className={styles.footerInfo}>
            <div className={styles.footerItem}>
              <UsersIcon size={24} />
              <span>CHUNG TAY CHUYỂN ĐỔI SỐ<br/>VÌ CUỘC SỐNG TỐT ĐẸP HƠN</span>
            </div>
            <div className={styles.footerItem}>
              <ShieldIcon size={24} />
              <span>AN TOÀN - BẢO MẬT<br/>HIỆU QUẢ - TIẾT KIỆM</span>
            </div>
          </div>
          <div className={styles.footerBanner}>
            <Heart size={18} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '10px' }} />
            MỖI NGƯỜI DÂN LÀ MỘT CÔNG DÂN SỐ - MỖI GIA ĐÌNH LÀ MỘT GIA ĐÌNH SỐ
            <Heart size={18} style={{ display: 'inline-block', verticalAlign: 'middle', marginLeft: '10px' }} />
          </div>
        </div>

      </div>

      {/* Nhóm mã QR tách riêng ngoài bảng tổng */}
      {SHOW_FEEDBACK_QR && (
        <div className={styles.masterQrSection} style={{ borderColor: '#fb923c', marginBottom: 0 }}>
          <h3 style={{ color: '#c2410c' }}>Mã QR Phản Ánh - Kiến Nghị (Tách Riêng)</h3>
          <p>
            Kênh phản ánh, kiến nghị trực tiếp của người dân được tách riêng bên ngoài bảng tổng hợp (dự phòng để triển khai ở giai đoạn sau khi có kinh phí).
          </p>
          <div className={styles.singleQrCardWrap}>
            <QRCodeCard 
              title="PHẢN ÁNH - KIẾN NGHỊ CỦA NGƯỜI DÂN" 
              description="Phản ánh kịp thời các vấn đề để chính quyền xử lý"
              icon={MessageSquare}
              color="#ea580c"
              qrValue={`${window.location.origin}/phan-anh`}
            />
          </div>
        </div>
      )}

      {/* Master QR Code */}
      <div className={styles.masterQrSection}>
        <h3>Mã QR Tổng Hợp (Mô Hình Ấp Thông Minh)</h3>
        <p>
          Sử dụng mã QR này để in ra đóng khung treo tại nhà văn hóa ấp hoặc điểm công cộng. Khi quét mã, người dân sẽ truy cập ngay vào tất cả tiện ích bên trên.
        </p>
        <div className={styles.printActions}>
          <a
            href="/in-ma-qr-tong-hop"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.openPrintBtn}
          >
            <Printer size={18} /> Mở Trang In Đóng Khung (Khổ A4)
          </a>
        </div>
        <MasterQRPoster />
      </div>
    </div>
  );
};

export default QRCodePage;
