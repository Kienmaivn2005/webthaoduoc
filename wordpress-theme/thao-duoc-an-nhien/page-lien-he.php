<?php
/*
Template Name: Liên hệ
*/
get_header();
?>
<div class="max-w-6xl mx-auto px-4 py-10">
  <h1 class="text-2xl sm:text-3xl font-extrabold text-[#1B5E20] text-center mb-8">Liên Hệ Thảo Dược An Nhiên</h1>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
    <div class="lg:col-span-5 bg-white rounded-3xl border border-emerald-100 p-6 shadow-xs space-y-4 text-sm text-gray-700">
      <h2 class="font-bold text-lg text-gray-900">Thông tin liên hệ</h2>
      <p>📍 <strong>Địa chỉ:</strong> 17A Hà Huy Tập, Phường Tân Lợi, TP. Buôn Ma Thuột</p>
      <p>📞 <strong>Hotline / Zalo:</strong> <a href="tel:0385848491" class="text-[#1B5E20] font-bold">0385848491</a></p>
      <p>✉️ <strong>Email:</strong> cskh@thaoduocannhien.com</p>
      <p>⏰ <strong>Giờ làm việc:</strong> 08:00 – 21:00 hằng ngày</p>
    </div>
    <div class="lg:col-span-7 bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 shadow-xs">
      <h2 class="font-bold text-xl text-gray-900 mb-4">Gửi tin nhắn tư vấn</h2>
      <form onsubmit="event.preventDefault(); alert('Cảm ơn bạn đã liên hệ! Thảo Dược An Nhiên sẽ phản hồi sớm nhất.'); this.reset();" class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="text" required placeholder="Họ và tên *" class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm" />
          <input type="tel" required placeholder="Số điện thoại *" class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm" />
        </div>
        <textarea required rows="4" placeholder="Nội dung cần tư vấn..." class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm"></textarea>
        <button type="submit" class="px-7 py-3.5 rounded-xl bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-sm cursor-pointer">
          Gửi yêu cầu tư vấn
        </button>
      </form>
    </div>
  </div>
</div>
<?php get_footer(); ?>
