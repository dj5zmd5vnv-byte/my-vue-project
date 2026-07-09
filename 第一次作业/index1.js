<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>习题一：图文相册收藏管理</title>
  <!-- 引入 Vue 3（CDN 方式） -->
  <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
  <title>图文相册收藏管理</title>
  <!-- 引入 Vue 2（CDN 方式） -->
  <script src="https://cdn.jsdelivr.net/npm/vue@2.7.14/dist/vue.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
 
    body {
      font-family: "Microsoft YaHei", sans-serif;
      background: #f5f5f7;
      padding: 32px 20px;
      color: #1d1d1f;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #f0f2f5;
      min-height: 100vh;
      padding: 40px 20px;
      display: flex;
      justify-content: center;
    }
    .container { max-width: 1100px; margin: 0 auto; }
    h1 { text-align: center; margin-bottom: 32px; font-size: 28px; }
    .panel {
      background: #fff;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 24px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.04);
 
    .container {
      max-width: 900px;
      width: 100%;
      background: white;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      padding: 30px;
    }
    .form-row { display: flex; gap: 12px; }
    input[type="text"] {
 
    h1 {
      text-align: center;
      color: #333;
      margin-bottom: 30px;
      font-size: 28px;
    }
 
    .add-section {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }
 
    .add-section input {
      flex: 1;
      padding: 10px 14px;
      border: 1px solid #d2d2d7;
      padding: 12px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.3s;
    }
    input[type="text"]:focus { border-color: #0071e3; }
    button {
      padding: 10px 20px;
 
    .add-section input:focus {
      border-color: #4a90d9;
    }
 
    .add-section button {
      padding: 12px 24px;
      background: #4a90d9;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.3s;
      white-space: nowrap;
    }
    .btn-primary { background: #0071e3; color: #fff; }
    .btn-primary:disabled { background: #d2d2d7; cursor: not-allowed; }
    .gallery {
 
    .add-section button:hover:not(:disabled) {
      background: #357abd;
    }
 
    .add-section button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
 
    .search-section {
      margin-bottom: 24px;
    }
 
    .search-section input {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 14px;
      outline: none;
    }
 
    .search-section input:focus {
      border-color: #4a90d9;
    }
 
    .image-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 20px;
    }
    .card {
      background: #fff;
 
    .image-card {
      border: 3px solid #e0e0e0;
      border-radius: 12px;
      overflow: hidden;
      border: 2px solid transparent;
      box-shadow: 0 2px 12px rgba(0,0,0,0.04);
      background: white;
      transition: all 0.3s;
    }
    .card.favorited { border-color: #ff3b30; }
    .card-image {
 
    .image-card.favorited {
      border-color: #ff4757;
      box-shadow: 0 0 15px rgba(255,71,87,0.3);
    }
 
    .image-card img {
      width: 100%;
      height: 180px;
      object-fit: cover;
      display: block;
    }
 
    .image-card .card-body {
      padding: 12px;
    }
 
    .image-card .card-title {
      font-size: 14px;
      color: #333;
      margin-bottom: 12px;
      text-align: center;
      word-break: break-all;
    }
 
    .image-card .card-actions {
      display: flex;
      gap: 8px;
    }
 
    .image-card button {
      flex: 1;
      padding: 8px;
      border: none;
      border-radius: 6px;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.3s;
    }
 
    .btn-favorite {
      background: #ffe0e0;
      color: #ff4757;
    }
 
    .btn-favorite.active {
      background: #ff4757;
      color: white;
    }
 
    .btn-delete {
      background: #f0f0f0;
      color: #666;
    }
    .card-body { padding: 12px 16px; }
    .card-title { font-size: 14px; font-weight: 500; }
    .card-actions { display: flex; gap: 8px; margin-top: 12px; }
    .btn-fav { flex: 1; background: #f5f5f7; }
    .btn-fav.active { background: #ff3b30; color: #fff; }
    .btn-del { background: #f5f5f7; color: #ff3b30; }
    .empty {
 
    .btn-delete:hover {
      background: #ff4757;
      color: white;
    }
 
    .empty-state {
      text-align: center;
      padding: 40px;
      color: #86868b;
      padding: 60px 20px;
      color: #999;
    }
 
    .empty-state .icon {
      font-size: 48px;
      margin-bottom: 16px;
    }
  </style>
</head>
<body>
  <div id="app">
    <div class="container">
      <h1>习题一：图文相册收藏管理</h1>
      <h1>图文相册收藏管理</h1>
 
      <!-- 新增图片区域 -->
      <div class="panel">
        <div class="form-row">
          <input
            type="text"
            v-model="newImageUrl"
            placeholder="请输入图片链接"
            @keyup.enter="addImage"
          />
          <button
            class="btn-primary"
            v-bind:disabled="!newImageUrl.trim()"
            v-on:click="addImage"
          >添加图片</button>
        </div>
      <div class="add-section">
        <input 
          type="text" 
          v-model="newImageUrl" 
          placeholder="请输入图片链接地址..."
          @keyup.enter="addImage"
        />
        <button 
          v-bind:disabled="newImageUrl.trim() === ''" 
          v-on:click="addImage"
        >
          添加图片
        </button>
      </div>
 
      <!-- 搜索区域 -->
      <div class="panel">
        <input
          type="text"
          v-model="searchKeyword"
          placeholder="搜索图片标题"
          style="width:100%"
      <!-- 搜索筛选区域 -->
      <div class="search-section">
        <input 
          type="text" 
          v-model="searchKeyword" 
          placeholder="搜索图片标题..."
        />
      </div>
 
      <!-- 图片列表 -->
      <div class="gallery">
        <div
          v-for="img in filteredImages"
          v-bind:key="img.id"
          v-bind:class="{ favorited: img.favorited }"
          class="card"
      <!-- 图片卡片列表 -->
      <div class="image-grid" v-if="filteredImages.length > 0">
        <div 
          v-for="image in filteredImages" 
          :key="image.id" 
          class="image-card"
          v-bind:class="{ favorited: image.isFavorite }"
        >
          <img v-bind:src="img.url" v-bind:alt="img.title" class="card-image" />
          <img 
            v-bind:src="image.url" 
            :alt="image.title"
            @error="handleImageError(image)"
          />
          <div class="card-body">
            <div class="card-title">{{ img.title }}</div>
            <div class="card-title">{{ image.title }}</div>
            <div class="card-actions">
              <button
                class="btn-fav"
                v-bind:class="{ active: img.favorited }"
                v-on:click="toggleFavorite(img.id)"
              >{{ img.favorited ? '已收藏' : '收藏' }}</button>
              <button
                class="btn-del"
                v-on:click="deleteImage(img.id)"
              >删除</button>
              <button 
                class="btn-favorite"
                v-bind:class="{ active: image.isFavorite }"
                v-on:click="toggleFavorite(image.id)"
              >
                {{ image.isFavorite ? '已收藏' : '收藏' }}
              </button>
              <button 
                class="btn-delete"
                v-on:click="deleteImage(image.id)"
              >
                删除
              </button>
            </div>
          </div>
        </div>
      </div>
 
      <div v-if="filteredImages.length === 0" class="empty">
        暂无图片，请添加或调整搜索关键词
      <!-- 空状态 -->
      <div class="empty-state" v-else>
        <div class="icon"></div>
        <p>暂无图片，添加一些吧~</p>
      </div>
    </div>
  </div>
 
  <script>
    const { createApp, ref, computed } = Vue;
    new Vue({
      el: '#app',
      data: {
        newImageUrl: '',
        searchKeyword: '',
        // 增加更多示例照片（共 12 张）
        images: [
          { id: 1, url: 'https://picsum.photos/id/1015/400/300', title: '山间风景', isFavorite: false },
          { id: 2, url: 'https://picsum.photos/id/1043/400/300', title: '城市建筑', isFavorite: true },
          { id: 3, url: 'https://picsum.photos/id/106/400/300', title: '花卉特写', isFavorite: false },
          { id: 4, url: 'https://picsum.photos/id/1084/400/300', title: '可爱狐狸', isFavorite: false },
          { id: 5, url: 'https://picsum.photos/id/1036/400/300', title: '雪山湖泊', isFavorite: true },
          { id: 6, url: 'https://picsum.photos/id/1016/400/300', title: '沙漠夕阳', isFavorite: false },
          { id: 7, url: 'https://picsum.photos/id/1020/400/300', title: '海边椰林', isFavorite: false },
          { id: 8, url: 'https://picsum.photos/id/1024/400/300', title: '林间小屋', isFavorite: true },
          { id: 9, url: 'https://picsum.photos/id/1039/400/300', title: '秋日落叶', isFavorite: false },
          { id: 10, url: 'https://picsum.photos/id/1047/400/300', title: '咖啡馆', isFavorite: false },
          { id: 11, url: 'https://picsum.photos/id/1050/400/300', title: '星空银河', isFavorite: true },
          { id: 12, url: 'https://picsum.photos/id/1055/400/300', title: '古镇水乡', isFavorite: false }
        ],
        nextId: 13
      },
      computed: {
        filteredImages() {
          const keyword = this.searchKeyword.trim().toLowerCase();
          if (!keyword) return this.images;
          return this.images.filter(image => 
            image.title.toLowerCase().includes(keyword)
          );
        }
      },
      methods: {
        addImage() {
          const url = this.newImageUrl.trim();
          if (!url) return;
 
    createApp({
      setup() {
        const newImageUrl = ref('');
        const searchKeyword = ref('');
          // 自动生成标题
          let title = '未命名图片';
          try {
            const urlObj = new URL(url);
            const pathParts = urlObj.pathname.split('/').filter(p => p);
            if (pathParts.length > 0) {
              title = decodeURIComponent(pathParts[pathParts.length - 1].split('.')[0]) || '图片';
            }
          } catch (e) {
            title = '自定义图片';
          }
 
        // 初始图片数据
        const images = ref([
          { id: 1, title: '山间晨雾', url: 'https://picsum.photos/id/10/600/400', favorited: false },
          { id: 2, title: '海岛日落', url: 'https://picsum.photos/id/15/600/400', favorited: true },
          { id: 3, title: '城市夜景', url: 'https://picsum.photos/id/20/600/400', favorited: false },
          { id: 4, title: '森林小路', url: 'https://picsum.photos/id/25/600/400', favorited: true }
        ]);
 
        // 计算属性：按关键词过滤
        const filteredImages = computed(() => {
          const kw = searchKeyword.value.trim().toLowerCase();
          if (!kw) return images.value;
          return images.value.filter(img => img.title.toLowerCase().includes(kw));
        });
 
        // 添加图片
        const addImage = () => {
          const url = newImageUrl.value.trim();
          if (!url) return;
          const title = url.split('/').pop().split('?')[0] || '新图片';
          images.value.unshift({
            id: Date.now(),
          this.images.unshift({
            id: this.nextId++,
            url: url,
            title: title,
            url: url,
            favorited: false
            isFavorite: false
          });
          newImageUrl.value = '';
        };
 
        // 切换收藏
        const toggleFavorite = (id) => {
          const img = images.value.find(i => i.id === id);
          if (img) img.favorited = !img.favorited;
        };
 
        // 删除图片
        const deleteImage = (id) => {
          const idx = images.value.findIndex(i => i.id === id);
          if (idx > -1) images.value.splice(idx, 1);
        };
 
        return {
          newImageUrl,
          searchKeyword,
          filteredImages,
          addImage,
          toggleFavorite,
          deleteImage
        };
          this.newImageUrl = '';
        },
        toggleFavorite(id) {
          const image = this.images.find(img => img.id === id);
          if (image) {
            image.isFavorite = !image.isFavorite;
          }
        },
        deleteImage(id) {
          this.images = this.images.filter(img => img.id !== id);
        },
        handleImageError(image) {
          image.url = 'data:image/svg+xml,' + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
              <rect fill="#f0f0f0" width="400" height="300"/>
              <text fill="#999" x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="16">
                图片加载失败
              </text>
            </svg>
          `);
        }
      }
    }).mount('#app');
    });
  </script>
</body>
</html>