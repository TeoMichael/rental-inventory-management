/**
 * Vietnamese interface text, keyed by the English source string.
 * Glossary: property = nhà cho thuê, room = phòng, item = món đồ,
 * inventory = đồ đạc, tenancy = hợp đồng thuê, inspection = biên bản kiểm tra,
 * handover = bàn giao, check-in = nhận nhà, check-out = trả nhà,
 * landlord = chủ nhà, tenant = người thuê, damage report = báo hỏng.
 */
export const vi: Record<string, string> = {
  // Stored values shown as labels
  Landlord: "Chủ nhà",
  Tenant: "Người thuê",
  New: "Mới",
  Good: "Tốt",
  Fair: "Khá",
  Damaged: "Hư hỏng",
  Broken: "Hỏng nặng",
  Furniture: "Nội thất",
  Appliance: "Thiết bị gia dụng",
  Electronics: "Đồ điện tử",
  "Kitchen Equipment": "Đồ dùng nhà bếp",
  "Bathroom Equipment": "Đồ dùng phòng tắm",
  Decoration: "Đồ trang trí",
  Other: "Khác",
  Upcoming: "Sắp bắt đầu",
  Active: "Đang thuê",
  Completed: "Đã kết thúc",
  Cancelled: "Đã huỷ",
  Reported: "Đã báo",
  Checking: "Đang kiểm tra",
  Repairing: "Đang sửa",
  Resolved: "Đã xử lý",
  Apartment: "Căn hộ",
  House: "Nhà riêng",
  Studio: "Studio",
  Townhouse: "Nhà phố",
  "check-in": "nhận nhà",
  "check-out": "trả nhà",

  // Navigation and shell
  Overview: "Tổng quan",
  Properties: "Nhà cho thuê",
  Inventory: "Đồ đạc",
  Tenancies: "Hợp đồng thuê",
  Inspections: "Biên bản kiểm tra",
  "Damage reports": "Báo hỏng",
  Damage: "Báo hỏng",
  "Property details": "Chi tiết nhà",
  Language: "Ngôn ngữ",
  "Interface language": "Ngôn ngữ giao diện",
  Workspace: "Không gian làm việc",
  "PROPERTY WORKSPACE": "KHÔNG GIAN QUẢN LÝ NHÀ",
  "Main navigation": "Điều hướng chính",
  "Quick navigation": "Điều hướng nhanh",
  "Open navigation": "Mở menu",
  "Close navigation": "Đóng menu",
  "A clearer handover.": "Bàn giao rõ ràng hơn.",
  "Keep a photo record today. Have peace of mind tomorrow.":
    "Lưu ảnh hôm nay. Yên tâm ngày mai.",
  "View inspections": "Xem biên bản kiểm tra",
  "Landlord workspace": "Không gian chủ nhà",
  "Tenant workspace": "Không gian người thuê",
  "Sign out": "Đăng xuất",
  "Offline · reconnect to refresh": "Mất kết nối · kết nối lại để làm mới",
  "Local emulator": "Trình giả lập cục bộ",
  "Firebase workspace": "Dữ liệu Firebase",
  "Retry connection": "Kết nối lại",
  "Loading your workspace…": "Đang tải dữ liệu…",
  "Your property. A clearer picture.": "Nhà của bạn. Bức tranh rõ ràng hơn.",
  "Your account could not be loaded.": "Không tải được tài khoản của bạn.",
  "Check your connection and try again.":
    "Hãy kiểm tra kết nối mạng và thử lại.",
  "Try again": "Thử lại",
  "Opening your workspace…": "Đang mở không gian làm việc…",
  "Waiting for your account connection. Check your connection if this takes a while.":
    "Đang chờ kết nối tài khoản. Nếu lâu quá, hãy kiểm tra kết nối mạng.",
  Reload: "Tải lại",
  "Finish your account": "Hoàn tất tài khoản",
  "Your sign-in exists. Add a profile to open your workspace.":
    "Bạn đã có thông tin đăng nhập. Hãy thêm hồ sơ để mở không gian làm việc.",
  "Your name": "Tên của bạn",
  Role: "Vai trò",
  "Save profile": "Lưu hồ sơ",
  "Verify your email": "Xác minh email",
  Verify: "Xác minh",
  "to securely access your assigned tenancy. Check your inbox for a verification link.":
    "để truy cập an toàn hợp đồng thuê của bạn. Hãy mở hộp thư để lấy đường link xác minh.",
  "I’ve verified my email": "Tôi đã xác minh email",
  "Resend email": "Gửi lại email",
  "Your email is not verified yet. Open the link in your inbox first.":
    "Email của bạn chưa được xác minh. Hãy mở đường link trong hộp thư trước.",
  "Verification email sent. Check your inbox.":
    "Đã gửi email xác minh. Hãy kiểm tra hộp thư.",
  "Something interrupted your workspace.": "Đã có sự cố khi mở trang.",
  "Please try again. Your saved records remain in Firebase.":
    "Hãy thử lại. Dữ liệu đã lưu vẫn còn nguyên trên Firebase.",
  "404 · Page not found": "404 · Không tìm thấy trang",
  "This door doesn’t open.": "Cánh cửa này không mở được.",
  "The page may have moved or the address is incorrect.":
    "Trang có thể đã được chuyển đi hoặc địa chỉ không đúng.",
  "Back to workspace": "Quay lại trang chính",
  "Close dialog": "Đóng hộp thoại",

  // Sign in
  "RENTAL INVENTORY, MADE CLEAR": "QUẢN LÝ ĐỒ ĐẠC NHÀ CHO THUÊ, RÕ RÀNG",
  "Good records.": "Ghi chép đầy đủ.",
  "Better handovers.": "Bàn giao suôn sẻ.",
  "Keep every room, every item, and every condition in one place. A little clarity goes a long way.":
    "Lưu mọi phòng, mọi món đồ và tình trạng của chúng ở một nơi. Rõ ràng một chút, đỡ rắc rối về sau.",
  "Everything accounted for": "Không sót món nào",
  "Built for landlords. Shared with tenants.":
    "Dành cho chủ nhà. Chia sẻ với người thuê.",
  "YOUR PROPERTY WORKSPACE": "KHÔNG GIAN QUẢN LÝ NHÀ CỦA BẠN",
  "Make yourself at home.": "Chào mừng bạn.",
  "Welcome back.": "Chào mừng trở lại.",
  "Create an account to start keeping a clearer record.":
    "Tạo tài khoản để bắt đầu ghi chép rõ ràng hơn.",
  "Sign in to pick up where you left off.": "Đăng nhập để tiếp tục công việc.",
  "I am a": "Tôi là",
  "Email address": "Địa chỉ email",
  Password: "Mật khẩu",
  "At least 8 characters": "Ít nhất 8 ký tự",
  "Please wait…": "Vui lòng chờ…",
  "Create account": "Tạo tài khoản",
  "Sign in": "Đăng nhập",
  "Forgot password?": "Quên mật khẩu?",
  "Already have an account?": "Đã có tài khoản?",
  "New to Keyline?": "Mới dùng Keyline?",
  "Create an account": "Tạo tài khoản",
  "Tenant access is linked to the verified email on your tenancy.":
    "Quyền truy cập của người thuê gắn với email đã xác minh trong hợp đồng thuê.",
  "you@example.com": "ban@example.com",
  "Enter your name.": "Hãy nhập tên của bạn.",
  "Account created. Resend verification from your workspace.":
    "Đã tạo tài khoản. Hãy gửi lại email xác minh từ trang làm việc.",
  "Enter your email first, then request a reset link.":
    "Hãy nhập email trước, rồi yêu cầu link đặt lại mật khẩu.",
  "If an account exists, a reset link has been sent.":
    "Nếu tài khoản tồn tại, link đặt lại mật khẩu đã được gửi.",

  // Setup screen
  "RENTAL INVENTORY": "ĐỒ ĐẠC NHÀ CHO THUÊ",
  "A PLACE FOR EVERY DETAIL": "MỌI CHI TIẾT ĐỀU CÓ CHỖ",
  "Every item.": "Mọi món đồ.",
  "Every handover.": "Mọi lần bàn giao.",
  "All accounted for.": "Không sót thứ gì.",
  "A clear, photographic record of your rental property. From the first set of keys to the final walkthrough.":
    "Hồ sơ rõ ràng, có ảnh cho nhà cho thuê của bạn. Từ lúc giao chìa khoá đến lần kiểm tra cuối cùng.",
  "Properties, rooms & inventory": "Nhà, phòng và đồ đạc",
  "Private records & preserved inspections":
    "Hồ sơ riêng tư và biên bản kiểm tra được lưu giữ",
  "WORKSPACE SETUP": "CÀI ĐẶT",
  "Connect your Firebase project": "Kết nối dự án Firebase",
  "Your app is ready for configuration. Add your project settings to enable secure accounts, inventory, and photo storage.":
    "Ứng dụng đã sẵn sàng để cấu hình. Thêm thông tin dự án để bật tài khoản, đồ đạc và lưu ảnh an toàn.",
  "Create a Firebase web app": "Tạo ứng dụng web Firebase",
  "Enable Email/Password Authentication and Firestore on Spark.":
    "Bật đăng nhập Email/Mật khẩu và Firestore trên gói Spark.",
  "Copy .env.example to .env.local": "Sao chép .env.example thành .env.local",
  "Fill in public Firebase web settings. Keep ImageKit runtime settings in .dev.vars as described in the deployment guide.":
    "Điền cấu hình web công khai của Firebase. Giữ cấu hình ImageKit trong .dev.vars như hướng dẫn triển khai.",
  "Deploy the security rules": "Triển khai security rules",
  "Follow docs/firebase-setup.md, then restart the development server.":
    "Làm theo docs/firebase-setup.md, rồi khởi động lại server phát triển.",
  "Prefer a local test? The documented Firebase Emulator Suite works without a live project.":
    "Muốn thử trên máy? Firebase Emulator Suite (có trong tài liệu) chạy được mà không cần dự án thật.",
  "Less uncertainty. Better handovers.": "Bớt lo lắng. Bàn giao suôn sẻ.",

  // Shared actions
  Cancel: "Huỷ",
  Close: "Đóng",
  Edit: "Sửa",
  View: "Xem",
  "View all": "Xem tất cả",
  "Save changes": "Lưu thay đổi",
  "Saving…": "Đang lưu…",
  "Removing…": "Đang xoá…",
  "Confirm removal": "Xác nhận xoá",
  Actions: "Thao tác",
  Loading: "Đang tải",
  "Last updated": "Cập nhật lần cuối",
  Status: "Trạng thái",
  Description: "Mô tả",
  Address: "Địa chỉ",
  Email: "Email",
  Phone: "Số điện thoại",
  "Phone (optional)": "Số điện thoại (không bắt buộc)",
  "Not provided": "Chưa cung cấp",
  "Not recorded": "Chưa ghi nhận",
  of: "trên",
  to: "đến",
  items: "món",
  rooms: "phòng",
  property: "nhà",
  properties: "nhà",
  "{count} inventory units": "{count} món đồ",
  "{count} inventory unit": "{count} món đồ",

  // Properties
  "Add a property": "Thêm nhà",
  "Edit property": "Sửa thông tin nhà",
  "Property updated.": "Đã cập nhật thông tin nhà.",
  "Your property is ready. Add a room next.":
    "Đã tạo nhà. Tiếp theo hãy thêm phòng.",
  "Property name": "Tên nhà",
  "e.g. Maple House": "VD: Nhà Hoa Phượng",
  "Property type": "Loại nhà",
  "Street, city, postcode": "Số nhà, đường, quận/huyện, thành phố",
  "A few useful details about this property":
    "Vài thông tin hữu ích về căn nhà",
  "Create property": "Tạo nhà",
  "View your assigned property items in Inventory.":
    "Xem đồ đạc của nhà bạn thuê trong mục Đồ đạc.",
  "YOUR PORTFOLIO": "DANH SÁCH CỦA BẠN",
  "A home for every room, item, and record.":
    "Nơi lưu mọi phòng, món đồ và hồ sơ.",
  "Add property": "Thêm nhà",
  "Search properties": "Tìm nhà",
  "Search properties…": "Tìm nhà…",
  Occupied: "Đang cho thuê",
  Available: "Còn trống",
  "No address added": "Chưa có địa chỉ",
  "No matching properties": "Không có nhà phù hợp",
  "Start with your first property": "Bắt đầu với căn nhà đầu tiên",
  "Try another property name.": "Hãy thử tên khác.",
  "Add a property, organize its rooms, then record what’s inside.":
    "Thêm nhà, chia phòng, rồi ghi lại đồ đạc bên trong.",
  "Access restricted": "Không có quyền truy cập",
  "Your assigned inventory is available in the Inventory section.":
    "Đồ đạc của nhà bạn thuê nằm trong mục Đồ đạc.",
  "Loading property…": "Đang tải thông tin nhà…",
  "Property unavailable": "Không mở được căn nhà này",
  "It may have been archived, or you do not have access.":
    "Có thể nhà đã được lưu trữ, hoặc bạn không có quyền truy cập.",
  "Back to properties": "Quay lại danh sách nhà",
  "All properties": "Tất cả nhà",
  "Manage the rooms and inventory in this property.":
    "Quản lý phòng và đồ đạc trong căn nhà này.",
  "Delete property": "Xoá nhà",
  "Add an address in property settings":
    "Thêm địa chỉ trong phần sửa thông tin nhà",
  Rooms: "Phòng",
  "Give every item a place.": "Món đồ nào cũng có chỗ của nó.",
  "Add room": "Thêm phòng",
  "inventory records": "mục đồ đạc",
  "Start room by room": "Bắt đầu từng phòng một",
  "Add a living room, bedroom, kitchen, or any space you want to document.":
    "Thêm phòng khách, phòng ngủ, nhà bếp hoặc bất kỳ không gian nào bạn muốn ghi lại.",
  "Edit room": "Sửa phòng",
  "Room name": "Tên phòng",
  "e.g. Living room": "VD: Phòng khách",
  "Save room": "Lưu phòng",
  "Room saved.": "Đã lưu phòng.",
  "Room removed.": "Đã xoá phòng.",
  "Property archived. Historical records are retained.":
    "Đã lưu trữ căn nhà. Hồ sơ cũ vẫn được giữ lại.",
  "Remove this property?": "Xoá căn nhà này?",
  "Remove this room?": "Xoá phòng này?",
  "This property and its live inventory will be hidden. Finish or cancel any active tenancies first. Inspection history is retained.":
    "Căn nhà và đồ đạc hiện tại sẽ bị ẩn. Hãy kết thúc hoặc huỷ các hợp đồng đang hiệu lực trước. Lịch sử kiểm tra vẫn được giữ lại.",
  "Remove the room’s live items first. This room will be archived and past records will remain available.":
    "Hãy xoá các món đồ trong phòng trước. Phòng sẽ được lưu trữ và hồ sơ cũ vẫn xem được.",
  "Edit {name}": "Sửa {name}",
  "Delete {name}": "Xoá {name}",
  "View {name}": "Xem {name}",
  "Remove {name}": "Gỡ {name}",

  // Inventory
  "Add an inventory item": "Thêm món đồ",
  "Edit inventory item": "Sửa món đồ",
  "Item updated. Past inspections are unchanged.":
    "Đã cập nhật món đồ. Các biên bản cũ không thay đổi.",
  "Item added to your inventory.": "Đã thêm món đồ vào danh sách.",
  "Item name": "Tên món đồ",
  "e.g. Three-seat sofa": "VD: Sofa ba chỗ",
  Property: "Nhà",
  "Select property": "Chọn nhà",
  Room: "Phòng",
  "Select room": "Chọn phòng",
  "Add a room in this property first.": "Hãy thêm phòng cho căn nhà này trước.",
  Category: "Danh mục",
  Quantity: "Số lượng",
  "Quantity:": "Số lượng:",
  Condition: "Tình trạng",
  "Estimated value": "Giá trị ước tính",
  "Estimated value (optional)": "Giá trị ước tính (không bắt buộc)",
  "Use one currency consistently across your workspace.":
    "Hãy dùng thống nhất một loại tiền tệ.",
  "Description / condition notes": "Mô tả / ghi chú tình trạng",
  "Brand, model, or details worth recording":
    "Hãng, mẫu mã hoặc chi tiết đáng ghi lại",
  "Item photos": "Ảnh món đồ",
  "Capture the item and any existing wear.":
    "Chụp món đồ và các vết hao mòn hiện có.",
  "Uploading photos…": "Đang tải ảnh lên…",
  "Add item": "Thêm món đồ",
  "Property inventory": "Đồ đạc trong nhà",
  "KNOW WHAT’S INSIDE": "BIẾT RÕ TRONG NHÀ CÓ GÌ",
  "A clear record of everything your properties provide.":
    "Danh sách rõ ràng mọi thứ có trong nhà của bạn.",
  "Browse the items in your assigned property. Past conditions are in Inspections.":
    "Xem đồ đạc của nhà bạn thuê. Tình trạng trước đây nằm trong mục Biên bản kiểm tra.",
  "Search items": "Tìm món đồ",
  "Search items…": "Tìm món đồ…",
  "Filter by property": "Lọc theo nhà",
  "Filter by room": "Lọc theo phòng",
  "Filter by category": "Lọc theo danh mục",
  "Filter by condition": "Lọc theo tình trạng",
  "All rooms": "Tất cả phòng",
  "All categories": "Tất cả danh mục",
  "All conditions": "Mọi tình trạng",
  "inventory records ·": "mục đồ đạc ·",
  "individual items": "món riêng lẻ",
  "Current condition": "Tình trạng hiện tại",
  Item: "Món đồ",
  "Property / room": "Nhà / phòng",
  "Unassigned room": "Chưa có phòng",
  "Archived room": "Phòng đã lưu trữ",
  "No photos yet": "Chưa có ảnh",
  "{count} photo": "{count} ảnh",
  "{count} photos": "{count} ảnh",
  "Edit item": "Sửa món đồ",
  "Delete item": "Xoá món đồ",
  "No items match your filters": "Không có món đồ nào khớp bộ lọc",
  "Try another search or change the filters to find your items.":
    "Hãy thử từ khoá khác hoặc đổi bộ lọc.",
  "Add rooms to a property, then record its furniture, appliances, and household items.":
    "Thêm phòng cho căn nhà, rồi ghi lại nội thất, thiết bị và đồ gia dụng.",
  "Your landlord’s inventory will appear here when your tenancy is linked.":
    "Danh sách đồ đạc của chủ nhà sẽ hiện ở đây khi hợp đồng thuê được liên kết.",
  "A clear record starts here": "Bắt đầu ghi chép từ đây",
  "No description recorded.": "Chưa có mô tả.",
  "No photos recorded": "Chưa có ảnh",
  "Remove this item?": "Xoá món đồ này?",
  "will be archived and removed from the live inventory. Its existing inspection snapshots and photos will be retained.":
    "sẽ được lưu trữ và gỡ khỏi danh sách đồ đạc hiện tại. Các biên bản kiểm tra và ảnh đã có vẫn được giữ lại.",
  "Keep item": "Giữ lại",

  // Photos
  "Add photos": "Thêm ảnh",
  "Take photo": "Chụp ảnh",
  "Preparing and uploading…": "Đang xử lý và tải lên…",
  "JPG, PNG or WebP · resized automatically before upload":
    "JPG, PNG hoặc WebP · tự động thu nhỏ trước khi tải lên",
  "Removing a photo detaches it here. Saved inspection evidence is retained.":
    "Gỡ ảnh chỉ bỏ nó khỏi đây. Ảnh trong biên bản đã lưu vẫn được giữ lại.",
  "Use up to 10 photos per record.": "Mỗi hồ sơ tối đa 10 ảnh.",
  "Open photo: {name}": "Mở ảnh: {name}",

  // Tenancies
  "Add tenancy": "Thêm hợp đồng thuê",
  "Edit tenancy": "Sửa hợp đồng thuê",
  "Tenant name": "Tên người thuê",
  "Use the email the tenant will sign in with.":
    "Dùng email mà người thuê sẽ đăng nhập.",
  "Email is fixed to preserve the tenant’s inspection history.":
    "Không đổi được email để giữ nguyên lịch sử kiểm tra của người thuê.",
  "Start date": "Ngày bắt đầu",
  "End date": "Ngày kết thúc",
  " (archived)": " (đã lưu trữ)",
  "Save tenancy": "Lưu hợp đồng",
  "RENTAL HANDOVERS": "BÀN GIAO NHÀ THUÊ",
  "Current and upcoming rental agreements.":
    "Các hợp đồng thuê hiện tại và sắp tới.",
  "Keep every tenancy connected to its property and handover history.":
    "Mỗi hợp đồng thuê luôn gắn với căn nhà và lịch sử bàn giao.",
  "Search tenancies": "Tìm hợp đồng thuê",
  "Search tenant or property…": "Tìm người thuê hoặc nhà…",
  "Filter tenancy property": "Lọc hợp đồng theo nhà",
  "Filter tenancy status": "Lọc hợp đồng theo trạng thái",
  "All statuses": "Mọi trạng thái",
  Tenancy: "Hợp đồng thuê",
  "Tenancy dates": "Thời hạn thuê",
  "Property address not provided": "Chưa có địa chỉ nhà",
  "View tenancy": "Xem hợp đồng",
  "No tenancies match": "Không có hợp đồng phù hợp",
  "Try another search or status filter.":
    "Hãy thử từ khoá khác hoặc đổi bộ lọc trạng thái.",
  "Your next tenancy starts here": "Hợp đồng thuê tiếp theo bắt đầu từ đây",
  "Add a tenant to a property to start recording handovers.":
    "Thêm người thuê cho một căn nhà để bắt đầu ghi lại việc bàn giao.",
  "Handover records": "Hồ sơ bàn giao",
  "Check-in & check-out": "Nhận nhà & trả nhà",
  "No inspections recorded for this tenancy yet.":
    "Hợp đồng này chưa có biên bản kiểm tra nào.",
  "New inspection": "Biên bản mới",
  Compare: "So sánh",
  "View handovers": "Xem bàn giao",

  // Inspections
  "Check-in": "Nhận nhà",
  "Check-out": "Trả nhà",
  " (recorded)": " (đã ghi nhận)",
  "Check-in inspection": "Biên bản nhận nhà",
  "Check-out inspection": "Biên bản trả nhà",
  "Inspection type": "Loại biên bản",
  "Add inventory to this property before recording an inspection.":
    "Hãy thêm đồ đạc cho căn nhà trước khi lập biên bản.",
  "This tenancy needs a check-in record before check-out.":
    "Hợp đồng này cần biên bản nhận nhà trước khi trả nhà.",
  "Review inventory ·": "Xem lại đồ đạc ·",
  "· Quantity": "· Số lượng",
  "Recorded condition": "Tình trạng ghi nhận",
  "Inspection notes": "Ghi chú kiểm tra",
  "Describe marks, wear, or anything the tenant should know.":
    "Mô tả vết xước, hao mòn hoặc điều người thuê cần biết.",
  "Inspection photos": "Ảnh kiểm tra",
  "Review every item before saving. A saved inspection is a permanent snapshot.":
    "Hãy xem lại từng món trước khi lưu. Biên bản đã lưu sẽ không sửa được.",
  "Save inspection": "Lưu biên bản",
  "Recording…": "Đang ghi…",
  "Create inspection": "Lập biên bản",
  Recorded: "Đã ghi nhận",
  "Tenant confirmed": "Người thuê đã xác nhận",
  "Historical snapshot": "Bản lưu lịch sử",
  "Loading recorded items…": "Đang tải các món đã ghi…",
  "Retry loading items": "Tải lại danh sách",
  "No additional notes.": "Không có ghi chú thêm.",
  "Tenant confirmed on": "Người thuê đã xác nhận ngày",
  "Review your check-in record": "Xem lại biên bản nhận nhà",
  "Confirm after reviewing the recorded conditions and photos. Contact your landlord about any differences before confirming.":
    "Hãy xác nhận sau khi xem kỹ tình trạng và ảnh đã ghi. Nếu có gì khác, hãy liên hệ chủ nhà trước khi xác nhận.",
  "Confirming…": "Đang xác nhận…",
  "Confirm check-in": "Xác nhận nhận nhà",
  "Check-in confirmed. Your confirmation has been recorded.":
    "Đã xác nhận nhận nhà. Xác nhận của bạn đã được ghi lại.",
  "Compare handovers": "So sánh bàn giao",
  "All tenancies": "Tất cả hợp đồng",
  "Previous property": "Nhà trước đây",
  "Both handovers are needed": "Cần đủ cả hai biên bản",
  "Record a check-in and a check-out for this tenancy to compare conditions and photos.":
    "Hãy lập biên bản nhận nhà và trả nhà cho hợp đồng này để so sánh tình trạng và ảnh.",
  "Check-in record": "Biên bản nhận nhà",
  "Check-out record": "Biên bản trả nhà",
  "items ·": "món ·",
  "items changed": "món đã thay đổi",
  "Show changes only": "Chỉ hiện thay đổi",
  Changed: "Đã thay đổi",
  "All recorded conditions and quantities match.":
    "Tình trạng và số lượng đều khớp.",
  Qty: "SL",
  "Item not recorded in this inspection.": "Món này không có trong biên bản.",
  "Inspection history": "Lịch sử kiểm tra",
  "Record each handover, confirm check-in, and compare item conditions over time.":
    "Ghi lại mỗi lần bàn giao, xác nhận nhận nhà và so sánh tình trạng đồ đạc theo thời gian.",
  "Each inspection keeps its own item names, conditions, notes, and photos.":
    "Mỗi biên bản giữ riêng tên món đồ, tình trạng, ghi chú và ảnh.",
  "Filter inspection tenancy": "Lọc biên bản theo hợp đồng",
  "Filter inspection type": "Lọc theo loại biên bản",
  "recorded items": "món đã ghi",
  Confirmed: "Đã xác nhận",
  "Awaiting confirmation": "Chờ xác nhận",
  "View record": "Xem biên bản",
  "Review and confirm check-in": "Xem và xác nhận nhận nhà",
  "No inspections recorded": "Chưa có biên bản nào",
  "Create a tenancy, then record a check-in inspection from the property inventory.":
    "Hãy tạo hợp đồng thuê, rồi lập biên bản nhận nhà từ danh sách đồ đạc.",
  "Your landlord’s handover records will appear here.":
    "Biên bản bàn giao của chủ nhà sẽ hiện ở đây.",
  "Historical records stay intact": "Hồ sơ cũ luôn được giữ nguyên",

  // Damage reports
  "Report damage": "Báo hỏng",
  "Tell your landlord what happened and add photos to help them assess the issue.":
    "Hãy cho chủ nhà biết chuyện gì đã xảy ra và thêm ảnh để họ đánh giá.",
  "No active tenancy": "Chưa có hợp đồng đang thuê",
  "You can submit a report when you have an active tenancy.":
    "Bạn có thể gửi báo hỏng khi có hợp đồng đang thuê.",
  "Your landlord needs to add inventory to this property before you can report an item.":
    "Chủ nhà cần thêm đồ đạc cho căn nhà trước khi bạn có thể báo hỏng.",
  "Affected item": "Món bị hỏng",
  "Choose an inventory item": "Chọn món đồ",
  "Describe the damage, where it is, and when you noticed it.":
    "Mô tả hư hỏng, vị trí và thời điểm bạn phát hiện.",
  "Supporting photos": "Ảnh minh chứng",
  "Add a close-up and a wider photo when possible.":
    "Nếu được, hãy thêm một ảnh cận cảnh và một ảnh toàn cảnh.",
  "Submitting…": "Đang gửi…",
  "Submit report": "Gửi báo hỏng",
  "Manage report": "Xử lý báo hỏng",
  "View report": "Xem báo hỏng",
  "Reported issue": "Sự cố được báo",
  "Submitted by": "Người gửi",
  "Report status": "Trạng thái báo hỏng",
  "Owner notes": "Ghi chú của chủ nhà",
  "Add an update, inspection result, or repair plan.":
    "Thêm cập nhật, kết quả kiểm tra hoặc kế hoạch sửa chữa.",
  "The tenant can see these notes.": "Người thuê sẽ thấy ghi chú này.",
  "Landlord update": "Cập nhật từ chủ nhà",
  "Your landlord has not added an update yet.": "Chủ nhà chưa có cập nhật nào.",
  "Save update": "Lưu cập nhật",
  "Damage reported on {name}": "Báo hỏng: {name}",
  "CARE FOR YOUR PROPERTY": "CHĂM SÓC NHÀ CỦA BẠN",
  "Track reported issues from the first notification to a completed repair.":
    "Theo dõi sự cố từ lúc được báo đến khi sửa xong.",
  "Let your landlord know when something needs attention, with photos and a clear description.":
    "Báo cho chủ nhà khi có gì cần xử lý, kèm ảnh và mô tả rõ ràng.",
  "Search damage reports": "Tìm báo hỏng",
  "Search item or issue…": "Tìm món đồ hoặc sự cố…",
  "Filter damage property": "Lọc báo hỏng theo nhà",
  "Filter damage status": "Lọc báo hỏng theo trạng thái",
  "No reports match": "Không có báo hỏng phù hợp",
  "Everything is looking good": "Mọi thứ đều ổn",
  "Damage reports submitted by your tenants will appear here.":
    "Báo hỏng do người thuê gửi sẽ hiện ở đây.",
  "Report an issue as soon as you notice it so your landlord can help.":
    "Hãy báo sự cố ngay khi phát hiện để chủ nhà kịp hỗ trợ.",
  "Waiting for your landlord’s update.": "Đang chờ chủ nhà cập nhật.",
  "Damage reporting becomes available when your tenancy is active.":
    "Bạn có thể báo hỏng khi hợp đồng thuê đang có hiệu lực.",

  // Landlord dashboard
  "Hello, {name}.": "Xin chào, {name}.",
  "YOUR WORKSPACE AT A GLANCE": "TỔNG QUAN",
  "A clear picture of your properties, tenants, and handovers.":
    "Toàn cảnh về nhà, người thuê và việc bàn giao của bạn.",
  "Add your first property": "Thêm căn nhà đầu tiên",
  "Manage properties": "Quản lý nhà",
  "EVERY DETAIL, IN ITS PLACE": "MỌI CHI TIẾT ĐỀU ĐÚNG CHỖ",
  "Good handovers start": "Bàn giao suôn sẻ",
  "with a clear record.": "bắt đầu từ ghi chép rõ ràng.",
  "{count} open report": "{count} báo hỏng đang mở",
  "{count} open reports": "{count} báo hỏng đang mở",
  "{count} pending": "{count} việc chờ xử lý",
  "{count} active tenant": "{count} người thuê đang ở",
  "{count} active tenants": "{count} người thuê đang ở",
  "Let’s get your first property ready": "Cùng chuẩn bị căn nhà đầu tiên",
  "Add a property, create its rooms, and record the items that make it a home.":
    "Thêm nhà, tạo các phòng và ghi lại những món đồ trong đó.",
  "Inventory units": "Món đồ",
  "Active tenancies": "Hợp đồng đang thuê",
  "Completed tenancies": "Hợp đồng đã kết thúc",
  "Open reports": "Báo hỏng đang mở",
  "Damaged units": "Món bị hỏng",
  "What needs attention?": "Việc cần chú ý",
  "Loading outstanding actions…": "Đang tải việc cần làm…",
  "Everything is up to date": "Mọi thứ đã được cập nhật",
  "No open damage reports or unconfirmed check-ins.":
    "Không có báo hỏng đang mở hay biên bản nhận nhà chờ xác nhận.",
  "· Reported": "· Báo ngày",
  "Check-in awaiting confirmation": "Biên bản nhận nhà chờ xác nhận",
  "Showing the oldest outstanding records. Open damage reports or inspections to see all.":
    "Đang hiện các việc tồn lâu nhất. Mở mục Báo hỏng hoặc Biên bản kiểm tra để xem tất cả.",
  "Manage reports": "Xử lý báo hỏng",
  "Your properties": "Nhà của bạn",
  "Inventory and tenancy coverage, in one place.":
    "Đồ đạc và hợp đồng thuê, gom về một chỗ.",
  inventory: "đồ đạc",
  unit: "món",
  units: "món",
  "Active tenants": "Người thuê đang ở",
  "Recent activity": "Hoạt động gần đây",
  "Latest changes to your saved records.":
    "Những thay đổi mới nhất trong hồ sơ của bạn.",
  "Loading recent activity…": "Đang tải hoạt động gần đây…",
  "Your saved properties, inventory, and handovers will appear here as you build your workspace.":
    "Nhà, đồ đạc và biên bản bàn giao bạn đã lưu sẽ hiện ở đây.",
  "Your property records are loading.": "Đang tải hồ sơ nhà của bạn.",
  "A RECORD YOU CAN RELY ON": "HỒ SƠ ĐÁNG TIN CẬY",

  // Tenant dashboard
  "Welcome home, {name}.": "Chào mừng về nhà, {name}.",
  "YOUR HOME, AT A GLANCE": "NHÀ CỦA BẠN, NHÌN NHANH",
  "Your tenancy, inventory, and handover records, all together.":
    "Hợp đồng thuê, đồ đạc và biên bản bàn giao, ở cùng một chỗ.",
  "Review check-in": "Xem biên bản nhận nhà",
  "Browse your inventory": "Xem đồ đạc",
  "SETTLE IN WITH A CLEAR RECORD": "DỌN VÀO VỚI HỒ SƠ RÕ RÀNG",
  "Your home.": "Nhà của bạn.",
  "Every detail recorded.": "Mọi chi tiết đều được ghi lại.",
  "Review your inventory and keep your landlord informed.":
    "Xem lại đồ đạc và giữ liên lạc với chủ nhà.",
  "Explore your inventory": "Xem đồ đạc",
  "My tenancies": "Hợp đồng của tôi",
  "Your tenancies": "Hợp đồng thuê của bạn",
  "Your tenancy will appear here": "Hợp đồng thuê của bạn sẽ hiện ở đây",
  "Your landlord can connect your account using your email address.":
    "Chủ nhà có thể liên kết tài khoản của bạn qua địa chỉ email.",
  "No tenancy assigned yet": "Chưa có hợp đồng thuê",
  "Your landlord can connect your account by adding a tenancy with your verified email address.":
    "Chủ nhà có thể liên kết tài khoản bằng cách thêm hợp đồng thuê với email đã xác minh của bạn.",
  Starts: "Bắt đầu",
  Ends: "Kết thúc",
  "Assigned property": "Nhà bạn thuê",
  "View inventory": "Xem đồ đạc",
  "Your next steps": "Việc tiếp theo",
  "The next steps for a smoother tenancy.":
    "Những việc nên làm để việc thuê nhà suôn sẻ hơn.",
  "To confirm": "Cần xác nhận",
  "No check-ins awaiting confirmation.":
    "Không có biên bản nhận nhà nào chờ xác nhận.",
  "Reported issues": "Sự cố đã báo",
  "Updates from your landlord.": "Cập nhật từ chủ nhà.",
  "You have no open damage reports.": "Bạn không có báo hỏng nào đang mở.",
  "Being repaired": "Đang sửa chữa",
  "Needs attention": "Cần chú ý",
  "Up to date": "Đã cập nhật",
  "A few useful actions for your home.":
    "Một vài thao tác hữu ích cho nhà bạn.",
  "Every item, with its current condition.":
    "Mọi món đồ, kèm tình trạng hiện tại.",
  "YOUR HOME, DOCUMENTED": "NHÀ CỦA BẠN, CÓ HỒ SƠ ĐẦY ĐỦ",

  // Activity feed

  // Messages set by the screens
  "Describe the issue before submitting your report.":
    "Hãy mô tả sự cố trước khi gửi báo hỏng.",
  "Choose your tenancy and the affected inventory item.":
    "Hãy chọn hợp đồng thuê và món đồ bị hỏng.",
  "Damage report submitted to your landlord.": "Đã gửi báo hỏng cho chủ nhà.",
  "Damage report updated.": "Đã cập nhật báo hỏng.",
  "Choose a tenancy with at least one inventory item.":
    "Hãy chọn hợp đồng thuê có ít nhất một món đồ.",
  "Record a check-in before creating a check-out inspection.":
    "Hãy lập biên bản nhận nhà trước khi lập biên bản trả nhà.",
  "Check-in inspection recorded.": "Đã lập biên bản nhận nhà.",
  "Check-out inspection recorded.": "Đã lập biên bản trả nhà.",
  "Remove the pending photos before changing property.":
    "Hãy gỡ các ảnh đang chờ trước khi đổi nhà.",
  "Item removed from live inventory. Inspection history is preserved.":
    "Đã gỡ món đồ khỏi danh sách hiện tại. Lịch sử kiểm tra vẫn được giữ lại.",
  "Tenancy created.": "Đã tạo hợp đồng thuê.",
  "Start date must be on or before the end date.":
    "Ngày bắt đầu phải trước hoặc trùng ngày kết thúc.",
  "Current rental properties": "Nhà đang cho thuê",
  "Distinct tenant email addresses": "Số email người thuê khác nhau",
  "Damaged or broken condition": "Tình trạng hư hỏng hoặc hỏng nặng",
  "Awaiting a resolution": "Đang chờ xử lý",
  "Your current rental agreements": "Các hợp đồng thuê hiện tại của bạn",
  "In your assigned properties": "Trong nhà bạn thuê",
  "Check-in records awaiting you": "Biên bản nhận nhà đang chờ bạn",
  "Issues your landlord is tracking": "Sự cố chủ nhà đang theo dõi",
  "{count} check-in confirmation pending":
    "{count} biên bản nhận nhà chờ xác nhận",
  "{count} check-in confirmations pending":
    "{count} biên bản nhận nhà chờ xác nhận",
  "{count} check-in record is ready for your review.":
    "{count} biên bản nhận nhà đang chờ bạn xem.",
  "{count} check-in records are ready for your review.":
    "{count} biên bản nhận nhà đang chờ bạn xem.",
  "{count} items": "{count} món",
  "{count} inventory records": "{count} mục đồ đạc",

  // Activity feed
  "Property archived": "Đã lưu trữ nhà",
  "Property updated": "Đã cập nhật nhà",
  "Property added": "Đã thêm nhà",
  "Item archived": "Đã lưu trữ món đồ",
  "Inventory item updated": "Đã cập nhật món đồ",
  "Inventory item added": "Đã thêm món đồ",
  "Tenancy updated.": "Đã cập nhật hợp đồng thuê.",
  "Tenancy updated": "Đã cập nhật hợp đồng thuê",
  "Tenancy added": "Đã thêm hợp đồng thuê",
  "Check-in recorded": "Đã lập biên bản nhận nhà",
  "Check-out recorded": "Đã lập biên bản trả nhà",
  "Tenant confirmed check-in": "Người thuê đã xác nhận nhận nhà",
  "Damage report updated": "Đã cập nhật báo hỏng",
  "Damage reported": "Đã báo hỏng",

  // Errors from the browser and Firebase
  "The email or password is incorrect.": "Email hoặc mật khẩu không đúng.",
  "This account is disabled.": "Tài khoản này đã bị vô hiệu hoá.",
  "An account already uses this email. Please sign in.":
    "Email này đã có tài khoản. Hãy đăng nhập.",
  "Use a password with at least 8 characters.":
    "Hãy dùng mật khẩu có ít nhất 8 ký tự.",
  "Too many attempts. Please wait a little and try again.":
    "Thử quá nhiều lần. Hãy chờ một lát rồi thử lại.",
  "Cannot connect. Check your internet connection and try again.":
    "Không kết nối được. Hãy kiểm tra mạng và thử lại.",
  "Enter a valid email address.": "Hãy nhập địa chỉ email hợp lệ.",
  "Email/password authentication must be enabled in Firebase.":
    "Cần bật đăng nhập Email/Mật khẩu trong Firebase.",
  "Access denied. Check your account permissions and deployed Firebase rules.":
    "Bị từ chối truy cập. Hãy kiểm tra quyền tài khoản và Firebase rules đã triển khai.",
  "Photo upload denied. Check your account permissions and tenancy.":
    "Không được phép tải ảnh. Hãy kiểm tra quyền tài khoản và hợp đồng thuê.",
  "Photo upload could not finish. Check your connection and try again.":
    "Chưa tải ảnh xong. Hãy kiểm tra kết nối và thử lại.",
  "Photo upload was canceled. Please try again.":
    "Đã huỷ tải ảnh. Hãy thử lại.",
  "Firebase is unavailable. Check your connection and try again.":
    "Không kết nối được Firebase. Hãy kiểm tra mạng và thử lại.",
  "Something went wrong. Please try again.": "Đã có lỗi. Hãy thử lại.",
  "Firebase is not configured. Add the public Firebase settings to .env.local and restart the app.":
    "Chưa cấu hình Firebase. Hãy thêm cấu hình Firebase công khai vào .env.local và khởi động lại ứng dụng.",

  // Errors from validation and the data layer
  "A photo URL is invalid.": "Đường dẫn ảnh không hợp lệ.",
  "A photo is incomplete. Remove it and upload again.":
    "Ảnh bị thiếu thông tin. Hãy gỡ ra và tải lại.",
  "A photo is invalid. Remove it and upload again.":
    "Ảnh không hợp lệ. Hãy gỡ ra và tải lại.",
  "A photo's ImageKit metadata is invalid. Remove it and upload again.":
    "Thông tin ImageKit của ảnh không hợp lệ. Hãy gỡ ra và tải lại.",
  "A room cannot be moved to another property.":
    "Không thể chuyển phòng sang nhà khác.",
  "Add at least one inventory item before creating an inspection.":
    "Hãy thêm ít nhất một món đồ trước khi lập biên bản.",
  "An active tenancy is required to upload photos.":
    "Cần có hợp đồng đang thuê để tải ảnh lên.",
  "An active tenancy is required to upload supporting photos.":
    "Cần có hợp đồng đang thuê để tải ảnh minh chứng.",
  "An archived property cannot accept an upcoming or active tenancy.":
    "Nhà đã lưu trữ không thể có hợp đồng sắp tới hoặc đang thuê.",
  "An item cannot be moved to another property.":
    "Không thể chuyển món đồ sang nhà khác.",
  "Cancelled tenancies cannot have new inspections.":
    "Hợp đồng đã huỷ không thể lập biên bản mới.",
  "Choose a nonempty photo.": "Hãy chọn một ảnh không rỗng.",
  "Choose a valid category.": "Hãy chọn danh mục hợp lệ.",
  "Choose a valid condition.": "Hãy chọn tình trạng hợp lệ.",
  "Choose a valid inspection condition.":
    "Hãy chọn tình trạng kiểm tra hợp lệ.",
  "Choose a valid property for the photo.": "Hãy chọn nhà hợp lệ cho ảnh.",
  "Choose a valid report status.": "Hãy chọn trạng thái báo hỏng hợp lệ.",
  "Choose a valid tenancy status.": "Hãy chọn trạng thái hợp đồng hợp lệ.",
  "Choose at least one photo.": "Hãy chọn ít nhất một ảnh.",
  "Choose check-in or check-out.": "Hãy chọn nhận nhà hoặc trả nhà.",
  "Complete or cancel all upcoming and active tenancies before archiving this property.":
    "Hãy kết thúc hoặc huỷ mọi hợp đồng sắp tới và đang thuê trước khi lưu trữ căn nhà.",
  "Create the check-in inspection before recording check-out.":
    "Hãy lập biên bản nhận nhà trước khi ghi trả nhà.",
  "Each item can appear only once in an inspection.":
    "Mỗi món đồ chỉ xuất hiện một lần trong biên bản.",
  "Each photo must be no larger than 40 MB before resizing.":
    "Mỗi ảnh không được lớn hơn 40 MB trước khi thu nhỏ.",
  "Each photo must be no larger than 8 MB.": "Mỗi ảnh không được lớn hơn 8 MB.",
  "Each photo must be nonempty and no larger than 8 MB.":
    "Mỗi ảnh phải có nội dung và không lớn hơn 8 MB.",
  "Estimated value must be zero or a positive amount.":
    "Giá trị ước tính phải bằng 0 hoặc là số dương.",
  "Every inspection item must belong to this property.":
    "Mọi món trong biên bản phải thuộc căn nhà này.",
  "Inventory changed while you were reviewing this inspection. Close the form, reopen it, and review the updated items before saving.":
    "Đồ đạc đã thay đổi trong lúc bạn xem biên bản. Hãy đóng và mở lại biểu mẫu, rồi xem lại các món đã cập nhật trước khi lưu.",
  "Move or archive the items in this room before archiving it.":
    "Hãy chuyển hoặc xoá các món đồ trong phòng trước khi lưu trữ phòng.",
  "Only check-in inspections require tenant confirmation.":
    "Chỉ biên bản nhận nhà mới cần người thuê xác nhận.",
  "Only landlords can make this change.": "Chỉ chủ nhà mới thay đổi được.",
  "Only tenants can perform this action.":
    "Chỉ người thuê mới làm được thao tác này.",
  "Photo upload could not finish. Please try again.":
    "Chưa tải ảnh xong. Hãy thử lại.",
  "Photos must be JPEG, PNG, or WebP images.":
    "Ảnh phải ở định dạng JPEG, PNG hoặc WebP.",
  "Photos must be JPEG, PNG, or WebP images matching their file type.":
    "Ảnh phải là JPEG, PNG hoặc WebP và đúng với loại tệp.",
  "Photos must belong to this property.": "Ảnh phải thuộc căn nhà này.",
  "Property and email cannot change after a tenancy is created. Cancel this tenancy and create a replacement.":
    "Không đổi được nhà và email sau khi tạo hợp đồng. Hãy huỷ hợp đồng này và tạo hợp đồng mới.",
  "Quantity must be a whole number between 1 and 10,000.":
    "Số lượng phải là số nguyên từ 1 đến 10.000.",
  "Select an item from your active tenancy to report damage.":
    "Hãy chọn một món đồ trong hợp đồng đang thuê để báo hỏng.",
  "Start date must not be after end date.":
    "Ngày bắt đầu không được sau ngày kết thúc.",
  "The selected room belongs to a different property.":
    "Phòng đã chọn thuộc một căn nhà khác.",
  "This inspection belongs to another tenant.":
    "Biên bản này thuộc về người thuê khác.",
  "This inspection has already been confirmed.":
    "Biên bản này đã được xác nhận.",
  "This item is no longer available in your active inventory.":
    "Món đồ này không còn trong danh sách đồ đạc hiện tại.",
  "This photo does not belong to the application.":
    "Ảnh này không thuộc ứng dụng.",
  "This property has been archived.": "Căn nhà này đã được lưu trữ.",
  "This tenancy changed. Refresh and try again.":
    "Hợp đồng này đã thay đổi. Hãy làm mới trang và thử lại.",
  "Verify your email address before accessing your tenancy.":
    "Hãy xác minh email trước khi truy cập hợp đồng thuê.",
  "Your session expired. Please sign in again.":
    "Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.",

  // Errors from the photo upload service
  "Account verification is unavailable. Please retry.":
    "Chưa xác minh được tài khoản. Hãy thử lại.",
  "Photo uploads are not configured.": "Chưa cấu hình tính năng tải ảnh.",
  "Photo uploads are unavailable. Please retry.":
    "Hiện không tải ảnh được. Hãy thử lại.",
  "Please sign in again before uploading photos.":
    "Hãy đăng nhập lại trước khi tải ảnh.",
  "Please sign in before uploading photos.": "Hãy đăng nhập trước khi tải ảnh.",
  "The daily photo upload limit for this account was reached. Please retry tomorrow.":
    "Tài khoản đã tải đủ số ảnh cho phép trong ngày. Hãy thử lại vào ngày mai.",
  "The photo could not be read. Please retry.":
    "Không đọc được ảnh. Hãy thử lại.",
  "The photo filename is invalid.": "Tên tệp ảnh không hợp lệ.",
  "The photo request is invalid.": "Yêu cầu tải ảnh không hợp lệ.",
  "The photo service could not save this photo. Please retry later.":
    "Dịch vụ ảnh không lưu được ảnh này. Hãy thử lại sau.",
  "The photo service is unavailable. Please retry.":
    "Dịch vụ ảnh đang gián đoạn. Hãy thử lại.",
  "The photo service returned an invalid response. The upload was retained; please retry.":
    "Dịch vụ ảnh trả về phản hồi không hợp lệ. Ảnh đã được giữ lại; hãy thử lại.",
  "The photo service returned an invalid response.":
    "Dịch vụ ảnh trả về phản hồi không hợp lệ.",
  "This property is unavailable for photo uploads.":
    "Không thể tải ảnh cho căn nhà này.",
  "Too many photos uploaded in a short time. Please wait a few minutes and retry.":
    "Bạn đã tải quá nhiều ảnh trong thời gian ngắn. Hãy chờ vài phút rồi thử lại.",
  "Use a photo filename of 255 characters or fewer.":
    "Tên tệp ảnh tối đa 255 ký tự.",
  "You do not have permission to upload photos here.":
    "Bạn không có quyền tải ảnh lên đây.",
  "Your account cannot upload photos here.":
    "Tài khoản của bạn không thể tải ảnh lên đây.",
  "Photo upload failed.": "Tải ảnh thất bại.",
  "Uploaded files were retained but were not attached; please retry your selection.":
    "Các ảnh đã tải được giữ lại nhưng chưa được gắn vào; hãy chọn lại ảnh.",
};

/** Record and field names that appear inside data-layer messages. */
const nouns: Record<string, string> = {
  property: "nhà",
  room: "phòng",
  item: "món đồ",
  tenancy: "hợp đồng thuê",
  inspection: "biên bản",
  "damage report": "báo hỏng",
  address: "địa chỉ",
  "damage description": "mô tả hư hỏng",
  description: "mô tả",
  email: "email",
  "inspection notes": "ghi chú kiểm tra",
  "item name": "tên món đồ",
  "owner notes": "ghi chú của chủ nhà",
  phone: "số điện thoại",
  "property name": "tên nhà",
  "property type": "loại nhà",
  "room name": "tên phòng",
  "tenant name": "tên người thuê",
  "start date": "ngày bắt đầu",
  "end date": "ngày kết thúc",
  "check-in": "nhận nhà",
  "check-out": "trả nhà",
};
function noun(value: string): string {
  return nouns[value.toLowerCase()] ?? value;
}
function capitalized(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

type Render = (
  match: RegExpExecArray,
  translate: (text: string) => string,
) => string;

/** Data-layer messages that embed a value, matched in order. */
export const viPatterns: [RegExp, Render][] = [
  [
    /^Photo upload failed\. (.*?)( Uploaded files were retained but were not attached; please retry your selection\.)?$/,
    (m, tr) =>
      ["Tải ảnh thất bại.", tr(m[1]), m[2] ? tr(m[2].trim()) : ""]
        .filter(Boolean)
        .join(" "),
  ],
  [
    /^(.+) could not be found\. It may have been removed\.$/,
    (m) => `Không tìm thấy ${noun(m[1])}. Có thể đã bị xoá.`,
  ],
  [
    /^You do not have permission to manage this (.+)\.$/,
    (m) => `Bạn không có quyền quản lý ${noun(m[1])} này.`,
  ],
  [
    /^This (.+) has been archived\.$/,
    (m) => `${capitalized(noun(m[1]))} này đã được lưu trữ.`,
  ],
  [/^(.+) is required\.$/, (m) => `${capitalized(noun(m[1]))} là bắt buộc.`],
  [
    /^(.+) must be (\d+) characters or fewer\.$/,
    (m) => `${capitalized(noun(m[1]))} tối đa ${m[2]} ký tự.`,
  ],
  [/^(.+) must be text\.$/, (m) => `${capitalized(noun(m[1]))} phải là chữ.`],
  [/^Enter a valid (.+)\.$/, (m) => `Hãy nhập ${noun(m[1])} hợp lệ.`],
  [/^Use (\d+) photos or fewer\.$/, (m) => `Tối đa ${m[1]} ảnh.`],
  [
    /^Upload (\d+) photos or fewer at once\.$/,
    (m) => `Mỗi lần tải tối đa ${m[1]} ảnh.`,
  ],
  [
    /^An inspection supports up to (\d+) items\. Split larger inventories between properties\.$/,
    (m) =>
      `Mỗi biên bản tối đa ${m[1]} món. Hãy chia danh sách lớn cho nhiều nhà.`,
  ],
  [
    /^A (check-in|check-out) inspection already exists for this tenancy\. Historical inspections cannot be overwritten\.$/,
    (m) =>
      `Hợp đồng này đã có biên bản ${noun(m[1])}. Không thể ghi đè biên bản cũ.`,
  ],
];
