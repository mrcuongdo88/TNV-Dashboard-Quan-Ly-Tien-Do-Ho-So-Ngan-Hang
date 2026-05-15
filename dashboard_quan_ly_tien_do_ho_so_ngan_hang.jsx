export default function BankPipelineDashboard() {
  const data = [
    {
      id: 1,
      bank: 'Vietcombank',
      department: 'CN Hải Phòng',
      sentDate: '14/05/2026',
      fileType: 'Hồ sơ vay vốn',
      value: '20 tỷ',
      status: 'Đang thẩm định',
      progress: 75,
      nextUpdate: '20/05/2026',
      owner: 'Nguyễn Văn A',
      priority: 'Cao'
    },
    {
      id: 2,
      bank: 'BIDV',
      department: 'Khối KHDN',
      sentDate: '13/05/2026',
      fileType: 'Hồ sơ bảo lãnh',
      value: '5 tỷ',
      status: 'Chờ bổ sung',
      progress: 45,
      nextUpdate: '18/05/2026',
      owner: 'Trần Thị B',
      priority: 'Trung bình'
    },
    {
      id: 3,
      bank: 'Techcombank',
      department: 'SME Hải Phòng',
      sentDate: '12/05/2026',
      fileType: 'Cấp hạn mức',
      value: '15 tỷ',
      status: 'Đã tiếp nhận',
      progress: 60,
      nextUpdate: '17/05/2026',
      owner: 'Lê Văn C',
      priority: 'Cao'
    },
    {
      id: 4,
      bank: 'MB Bank',
      department: 'KHDN',
      sentDate: '10/05/2026',
      fileType: 'Hồ sơ LC',
      value: '3 triệu USD',
      status: 'Phê duyệt sơ bộ',
      progress: 90,
      nextUpdate: '15/05/2026',
      owner: 'Phạm Văn D',
      priority: 'Khẩn'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Đang thẩm định':
        return 'bg-amber-100 text-amber-700';
      case 'Chờ bổ sung':
        return 'bg-red-100 text-red-700';
      case 'Đã tiếp nhận':
        return 'bg-blue-100 text-blue-700';
      case 'Phê duyệt sơ bộ':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Khẩn':
        return 'text-red-600';
      case 'Cao':
        return 'text-orange-500';
      default:
        return 'text-slate-600';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Dashboard Quản Lý Hồ Sơ Ngân Hàng
            </h1>
            <p className="text-slate-500 mt-1">
              Theo dõi tiến độ xử lý hồ sơ, hạn mức và cập nhật từ các ngân hàng
            </p>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Tìm ngân hàng..."
              className="px-4 py-2 rounded-2xl border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
            />
            <button className="px-5 py-2 rounded-2xl bg-slate-800 text-white shadow-lg hover:opacity-90 transition">
              + Thêm hồ sơ
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm">Tổng hồ sơ</p>
            <h2 className="text-3xl font-bold mt-2">24</h2>
            <p className="text-emerald-600 text-sm mt-2">+12% tháng này</p>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm">Đang xử lý</p>
            <h2 className="text-3xl font-bold mt-2">11</h2>
            <p className="text-amber-600 text-sm mt-2">Cần follow-up</p>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm">Đã phê duyệt</p>
            <h2 className="text-3xl font-bold mt-2">8</h2>
            <p className="text-green-600 text-sm mt-2">Tỷ lệ thành công 78%</p>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm">Giá trị hồ sơ</p>
            <h2 className="text-3xl font-bold mt-2">126 tỷ</h2>
            <p className="text-blue-600 text-sm mt-2">Tổng hạn mức gửi</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="text-xl font-semibold text-slate-800">
                Danh sách hồ sơ gửi ngân hàng
              </h3>
              <p className="text-slate-500 text-sm mt-1">
                Theo dõi trạng thái cập nhật theo thời gian thực
              </p>
            </div>

            <select className="px-4 py-2 rounded-xl border border-slate-200 text-sm">
              <option>Tất cả trạng thái</option>
              <option>Đang xử lý</option>
              <option>Đã phê duyệt</option>
              <option>Chờ bổ sung</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wide">
                <tr>
                  <th className="text-left px-5 py-4">STT</th>
                  <th className="text-left px-5 py-4">Ngân hàng</th>
                  <th className="text-left px-5 py-4">Loại hồ sơ</th>
                  <th className="text-left px-5 py-4">Giá trị</th>
                  <th className="text-left px-5 py-4">Ngày gửi</th>
                  <th className="text-left px-5 py-4">Tiến độ</th>
                  <th className="text-left px-5 py-4">Trạng thái</th>
                  <th className="text-left px-5 py-4">Ưu tiên</th>
                  <th className="text-left px-5 py-4">Cập nhật tiếp</th>
                  <th className="text-left px-5 py-4">PIC</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-100 hover:bg-slate-50 transition"
                  >
                    <td className="px-5 py-4 font-medium">{item.id}</td>
                    <td className="px-5 py-4">
                      <div>
                        <p className="font-semibold text-slate-800">{item.bank}</p>
                        <p className="text-xs text-slate-500">{item.department}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4">{item.fileType}</td>
                    <td className="px-5 py-4 font-semibold">{item.value}</td>
                    <td className="px-5 py-4">{item.sentDate}</td>
                    <td className="px-5 py-4 min-w-[180px]">
                      <div className="flex items-center gap-3">
                        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-slate-800 h-full rounded-full"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-600">
                          {item.progress}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className={`px-5 py-4 font-semibold ${getPriorityColor(item.priority)}`}>
                      {item.priority}
                    </td>
                    <td className="px-5 py-4">{item.nextUpdate}</td>
                    <td className="px-5 py-4">{item.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-4">
              Hồ sơ cần follow-up
            </h3>

            <div className="space-y-4">
              <div className="border border-slate-100 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <p className="font-semibold">BIDV - Hồ sơ bảo lãnh</p>
                  <span className="text-red-500 text-xs font-semibold">Khẩn</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  Cần bổ sung hợp đồng mua bán trước 18/05
                </p>
              </div>

              <div className="border border-slate-100 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <p className="font-semibold">Techcombank - Hạn mức</p>
                  <span className="text-orange-500 text-xs font-semibold">Cao</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  Follow-up phản hồi thẩm định SME
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 lg:col-span-2">
            <h3 className="font-semibold text-slate-800 mb-4">
              Timeline xử lý hồ sơ
            </h3>

            <div className="space-y-5">
              <div className="flex gap-4 items-start">
                <div className="w-3 h-3 rounded-full bg-blue-500 mt-2"></div>
                <div>
                  <p className="font-semibold">14/05/2026 - Vietcombank</p>
                  <p className="text-sm text-slate-500">
                    Đã hoàn tất tiếp nhận hồ sơ và chuyển thẩm định tín dụng.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-3 h-3 rounded-full bg-amber-500 mt-2"></div>
                <div>
                  <p className="font-semibold">13/05/2026 - BIDV</p>
                  <p className="text-sm text-slate-500">
                    Yêu cầu bổ sung thêm chứng từ pháp lý doanh nghiệp.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-3 h-3 rounded-full bg-green-500 mt-2"></div>
                <div>
                  <p className="font-semibold">10/05/2026 - MB Bank</p>
                  <p className="text-sm text-slate-500">
                    Hồ sơ LC được phê duyệt sơ bộ, chờ ký chính thức.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
