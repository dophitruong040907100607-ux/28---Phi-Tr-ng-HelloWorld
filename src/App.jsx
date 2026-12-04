import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [activeTopic, setActiveTopic] = useState('Tất cả')

  const topics = [
    { name: 'Tất cả', detail: 'Nội dung chính' },
    { name: 'Di sản', detail: 'Văn hóa – Di sản' },
    { name: 'Ẩm thực', detail: 'Đặc sản – Nét Việt' },
    { name: 'Lễ hội', detail: 'Truyền thống – Địa phương' },
  ]

  const culturalTopics = [
    {
      title: 'Áo Dài & Nón Lá',
      detail: 'Di sản – Cà Mau',
      description: 'Hai biểu tượng duyên dáng trong trang phục và đời sống Việt Nam.',
    },
    {
      title: 'Trống Đồng Đông Sơn',
      detail: 'Di sản – Miền Bắc',
      description: 'Nghệ thuật và ký ức văn hóa của người Việt cổ.',
    },
    {
      title: 'Phở, Bún & Gia Vị Việt',
      detail: 'Ẩm thực – Bắc – Trung – Nam',
      description: 'Những hương vị được tạo nên từ sự tinh tế của từng vùng miền.',
    },
    {
      title: 'Tết Nguyên Đán & Hội Làng',
      detail: 'Lễ hội – Khắp các vùng',
      description: 'Nơi nét truyền thống và tinh thần cộng đồng gặp nhau.',
    },
  ]

  const skills = [
    { name: 'HTML5 & CSS3', detail: 'Giao diện hiện đại, đáp ứng', color: '#ff5a36', icon: '</>' },
    { name: 'JavaScript ES6+', detail: 'DOM, API và logic ứng dụng', color: '#f4c542', icon: 'JS' },
    { name: 'React Hooks', detail: 'Component, Props và State', color: '#29a9d6', icon: '⚛' },
  ]

  const resources = [
    { name: 'MDN Web Docs', detail: 'Chuẩn HTML, CSS và JS', color: '#eee9ff', icon: 'M' },
    { name: 'React Docs', detail: 'Component & Hooks', color: '#e9f4ff', icon: '⚛' },
    { name: 'Vite Docs', detail: 'Build tool & HMR', color: '#f3edff', icon: 'V' },
    { name: 'GitHub', detail: 'Lưu trữ & hợp tác', color: '#e9edf2', icon: '●' },
  ]

  const filteredTopics =
    activeTopic === 'Tất cả'
      ? culturalTopics
      : culturalTopics.filter((item) => item.detail.toLowerCase().includes(activeTopic.toLowerCase()))

  return (
    <main className="portfolio">
      <section className="workspace">
        <span className="corner-label">WEB</span>
        <div className="intro">
          <div className="hero-mark" aria-hidden="true">
            <img src={heroImg} className="hero-mark-base" alt="" />
            <img src={reactLogo} className="hero-mark-react" alt="" />
            <img src={viteLogo} className="hero-mark-vite" alt="" />
          </div>
          <h1>Đỗ Phi Trường</h1>
          <div className="instruction">
            <span>Thiết kế giao diện React • tương tác bằng</span>
            <button className="counter" type="button" onClick={() => setCount((value) => value + 1)}>
              Số lượt {count}
            </button>
          </div>
        </div>

        <div className="content-area">
          <div className="section-intro">
            <span className="eyebrow">CHÀO MỪNG ĐẾN VỚI GÓC NHỎ CỦA MÌNH</span>
            <h2>Khám phá những điều mình yêu thích</h2>
            <p>Một chút công nghệ, một chút văn hóa và thật nhiều cảm hứng sáng tạo.</p>
          </div>

          <div className="content-grid">
            <article className="panel culture-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-kicker">TÌM HIỂU</span>
                  <h2>Chủ đề văn hóa</h2>
                </div>
                <div className="topic-tabs" aria-label="Lọc chủ đề văn hóa">
                  {topics.map((topic) => (
                    <button
                      type="button"
                      className={activeTopic === topic.name ? 'active' : ''}
                      key={topic.name}
                      onClick={() => setActiveTopic(topic.name)}
                    >
                      {topic.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="topic-list">
                {filteredTopics.map((topic, index) => (
                  <button
                    type="button"
                    className="topic-row"
                    key={topic.title}
                  >
                    <span className={`topic-number topic-number-${index + 1}`}>0{index + 1}</span>
                    <span className="topic-copy">
                      <strong>{topic.title}</strong>
                      <small>{topic.description}</small>
                    </span>
                    <em>{topic.detail}</em>
                    <span className="topic-arrow" aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            </article>

            <article className="panel profile-panel">
              <header className="panel-heading">
                <div>
                  <span className="panel-kicker">ĐÔI ĐIỀU VỀ MÌNH</span>
                  <h2>Thông tin &amp; kỹ năng</h2>
                </div>
                <span className="heading-icon">✳</span>
              </header>
              <div className="profile-content">
                <h3>Sáng tạo giao diện Việt</h3>
                <p>Tập trung xây dựng giao diện rõ ràng, dễ sử dụng và mang hơi thở văn hóa Việt Nam.</p>
                <div className="skill-grid">
                  {skills.map((skill) => (
                    <div className="skill-item" key={skill.name}>
                      <span className="skill-icon" style={{ background: `${skill.color}18`, color: skill.color }}>{skill.icon}</span>
                      <strong>{skill.name}</strong>
                      <small>{skill.detail}</small>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="panel resource-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-kicker">BẮT ĐẦU TỪ ĐÂU?</span>
                  <h2>Tài liệu &amp; công cụ</h2>
                  <p>Những nơi mình thường ghé qua để học hỏi và tạo nên điều mới.</p>
                </div>
              </div>
              <div className="resource-grid">
                {resources.map((resource) => (
                  <a className="resource-item" href="#" key={resource.name}>
                    <span className="resource-icon" style={{ background: resource.color }}>{resource.icon}</span>
                    <span className="resource-copy">
                      <strong>{resource.name}</strong>
                      <small>{resource.detail}</small>
                    </span>
                    <span className="resource-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
