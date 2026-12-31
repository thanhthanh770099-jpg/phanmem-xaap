import React from 'react';
import { QrCode, Star, Heart, Smartphone, Printer, ArrowLeft } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import styles from './MasterQRPoster.module.css';

const UTILITIES = [
  'Cổng DVC Quốc gia',
  'Tích hợp giấy tờ VNeID',
  'Thanh toán không dùng tiền mặt',
  'Smart Vĩnh Long',
  'Thông tin Bí thư & Trưởng ấp',
  'An ninh trật tự',
  'Tra cứu BHYT',
  'Viettel Tammi'
];

export const MasterQRPoster = ({ qrUrl }) => {
  const targetUrl = qrUrl || `${window.location.origin}/cong-dan`;

  return (
    <div className={styles.outerFrame}>
      <div className={styles.innerSurface}>
        <div className={styles.ornamentalBorder}>
          {/* 4 góc bo viền nối trang trí */}
          <span className={`${styles.corner} ${styles.cornerTL}`} aria-hidden="true" />
          <span className={`${styles.corner} ${styles.cornerTR}`} aria-hidden="true" />
          <span className={`${styles.corner} ${styles.cornerBL}`} aria-hidden="true" />
          <span className={`${styles.corner} ${styles.cornerBR}`} aria-hidden="true" />

          {/* Header */}
          <div className={styles.header}>
            <div className={styles.orgRow}>
              <Star size={24} color="#dc2626" fill="#facc15" strokeWidth={2.2} className={styles.starIcon} />
              <h2 className={styles.orgTitle}>ỦY BAN NHÂN DÂN XÃ CHÂU THÀNH</h2>
              <Star size={24} color="#dc2626" fill="#facc15" strokeWidth={2.2} className={styles.starIcon} />
            </div>

            <div className={styles.subLabel}>MÔ HÌNH CHUYỂN ĐỔI SỐ CỘNG ĐỒNG</div>
            <h1 className={styles.heroTitle}>ẤP THÔNG MINH</h1>

            <div className={styles.pillBanner}>
              QUÉT MÃ QR ĐỂ KẾT NỐI - TIỆN ÍCH TRONG TẦM TAY
            </div>
          </div>

          {/* Centerpiece QR Pedestal */}
          <div className={styles.pedestalWrap}>
            <div className={styles.qrPedestal}>
              <div className={styles.iconBadge}>
                <QrCode size={32} color="#ffffff" strokeWidth={2.2} />
              </div>

              <div className={styles.pedestalTitle}>MÃ QR TỔNG HỢP</div>

              <div className={styles.qrScanFrame}>
                <span className={`${styles.scanCorner} ${styles.scanTL}`} aria-hidden="true" />
                <span className={`${styles.scanCorner} ${styles.scanTR}`} aria-hidden="true" />
                <span className={`${styles.scanCorner} ${styles.scanBL}`} aria-hidden="true" />
                <span className={`${styles.scanCorner} ${styles.scanBR}`} aria-hidden="true" />
                <div className={styles.qrInnerBox}>
                  <QRCodeSVG value={targetUrl} size={215} level="H" />
                </div>
              </div>

              <div className={styles.scanHint}>
                <Smartphone size={16} />
                <span>Mở Camera hoặc Zalo để quét mã truy cập</span>
              </div>
              <p className={styles.pedestalDesc}>
                Chỉ cần quét <strong>1 mã duy nhất</strong> để sử dụng tất cả tiện ích số của Ấp Thông Minh
              </p>
            </div>
          </div>

          {/* Danh sách tiện ích tích hợp */}
          <div className={styles.utilitiesRow}>
            {UTILITIES.map((item) => (
              <span key={item} className={styles.utilityPill}>
                {item}
              </span>
            ))}
          </div>

          {/* Footer Banner */}
          <div className={styles.sloganText}>
            🌿 CÔNG NGHỆ SỐ - KẾT NỐI NGƯỜI DÂN - XÂY DỰNG ẤP VĂN MINH, HIỆN ĐẠI 🌿
          </div>
          <div className={styles.footerRibbon}>
            <Heart size={15} fill="#fde047" color="#fde047" />
            <span>MỖI NGƯỜI DÂN LÀ MỘT CÔNG DÂN SỐ - MỖI GIA ĐÌNH LÀ MỘT GIA ĐÌNH SỐ</span>
            <Heart size={15} fill="#fde047" color="#fde047" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const MasterQRPrintPage = () => {
  return (
    <div className={styles.printPage}>
      <div className={styles.printToolbar}>
        <button
          type="button"
          className={styles.backBtn}
          onClick={() => {
            if (window.history.length > 1) {
              window.history.back();
            } else {
              window.location.href = '/';
            }
          }}
        >
          <ArrowLeft size={16} /> Quay lại
        </button>
        <div className={styles.toolbarNote}>
          Mẹo: Khi bấm In, chọn <strong>Lưu dưới dạng PDF</strong> hoặc chọn máy in màu, bật mục <strong>Đồ họa nền (Background graphics)</strong> để giữ đủ màu viền và bóng nổi.
        </div>
        <button type="button" className={styles.printBtn} onClick={() => window.print()}>
          <Printer size={17} /> In / Xuất PDF (Khổ A4)
        </button>
      </div>

      <div className={styles.printCanvas}>
        <MasterQRPoster />
      </div>
    </div>
  );
};

export default MasterQRPoster;
