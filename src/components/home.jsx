import React, { useState } from 'react'
import './home.css'

const PRI_CHARACTER = {
  name: '프랙탈 요정 프리 (PRI)',
  description: 'Pattern, Repeat, Idea의 줄임말',
  intro: '나는 패턴과 반복을 사랑하는 프랙탈 요정 프리야. 네가 만든 도형 속에서 합동과 대칭, 그리고 프랙탈 패턴을 같이 찾아볼게!',
  teacherIntro: `얘들아, 오늘부터 도형과 프랙탈, 코딩을 도와줄 AI 친구가 있어.
이름은 프랙탈 요정 프리야.
프리는 다 알고 있는 존재가 아니라,
우리가 던지는 질문에 맞춰 '패턴'을 찾아주는 친구야.
그래서 프리가 틀릴 수도 있고, 우리가 프리를 검사해 줘야 해.`
}

const PROMPTS = {
  intro: [
    {
      id: 'A-1',
      title: '프랙탈과 합동·대칭 개념 연결',
      prompt: `프랙탈 요정 프리,
5학년 2학기 수학에서 배우는 합동과 대칭을 이용해서
프랙탈을 쉽게 설명해 줘.
예를 들어 시어핀스키 삼각형이나 프랙탈 나무가
왜 '합동 도형'과 '대칭'과 관련이 있는지
초등학교 5학년이 이해할 수 있게 설명해 줘.`
    },
    {
      id: 'A-2',
      title: '자연 속 프랙탈에서 대칭 찾기',
      prompt: `프리야, 자연 속 프랙탈 예를 들면서
그 안에서 대칭이 어떻게 나타나는지도 같이 설명해 줘.
나무, 눈송이, 브로콜리 같은 예를 사용해 줘.`
    }
  ],
  coding: [
    {
      id: 'B-1',
      title: '시어핀스키 삼각형 코드 만들기',
      prompt: `프리야, VIBE 코딩에서 터틀 그래픽을 사용해서
시어핀스키 삼각형 프랙탈을 그릴 수 있는 코드를 만들어 줘.
초등학교 5학년 수준에서 이해할 수 있도록
1단계, 2단계, 3단계처럼 단계별로 나눠서 설명해 주고,
특히 이 프랙탈이 합동인 작은 삼각형들이 반복되는 구조라는 점을
코드 설명에 같이 써 줘.`
    },
    {
      id: 'B-2',
      title: '합동과 대칭 강조 버전 (시어핀스키)',
      prompt: `프리야, 시어핀스키 삼각형 코드를 설명할 때
어떤 삼각형들이 서로 합동이고,
어떤 부분에서 대칭이라고 볼 수 있는지
주석으로 달아서 설명해 줘.
예를 들어 '이 세 개의 작은 삼각형은 서로 합동입니다'처럼
주석을 달아 줘.`
    },
    {
      id: 'B-3',
      title: '프랙탈 나무 코드',
      prompt: `프리야, VIBE 코딩에서 터틀 그래픽을 이용해
프랙탈 나무를 그리는 코드를 만들어 줘.
한 기둥에서 두 갈래로 가지가 나오는 모양으로,
왼쪽 가지와 오른쪽 가지가 대칭이 되도록 각도를 정해 줘.
그리고 코드 안 주석에
'여기서 왼쪽과 오른쪽 가지는 서로 대칭입니다'
이런 설명을 같이 넣어 줘.`
    },
    {
      id: 'B-4',
      title: '코흐 스노우플레이크 코드',
      prompt: `프리야, VIBE 코딩에서
**코흐 눈송이(코흐 스노우플레이크)**를 그리는 코드를 만들어 줘.
각 변이 서로 합동인 선분으로 이루어져 있고,
눈송이 전체가 회전 대칭을 가진다는 점을
초등학교 5학년 눈높이에 맞춰 설명해 줘.
단계별로 코드를 설명해 줘.`
    }
  ],
  debugging: [
    {
      id: 'C-1',
      title: '오류 찾기',
      prompt: `프리야, 내가 만든 VIBE 코딩 코드를 보여 줄게.
이 코드가 왜 제대로 프랙탈 모양을 그리지 못하는지
오류를 찾아서 알려줘.
그리고 초등학생도 이해할 수 있게
어떤 부분을 어떻게 고쳐야 하는지 단계별로 설명해 줘.`
    },
    {
      id: 'C-2',
      title: '합동/대칭이 깨진 이유 묻기',
      prompt: `프리야, 내 프랙탈 나무 그림을 보면
왼쪽 가지와 오른쪽 가지가 대칭이 아닌 것 같아.
각도나 길이 중에서 어떤 부분이 잘못되었는지
코드를 보고 알려줘.`
    }
  ],
  artwork: [
    {
      id: 'D-1',
      title: '작품 제목 만들기',
      prompt: `프리야, 내가 만든 프랙탈 작품을 설명해 줄게.
(여기에 작품 특징 입력: 예를 들면
'파란색 가지가 계속 나오는 프랙탈 나무 그림이야.
가지가 점점 가늘어지고 끝이 별처럼 보여.')
이 작품에 어울리는 제목을 5개 추천해 줘.
초등학생이 쓸 수 있는 짧고 멋진 제목으로 지어 줘.`
    },
    {
      id: 'D-2',
      title: '작품 설명 문장 만들기',
      prompt: `프리야, 위에서 지어준 제목 중 하나를 골랐어.
그 제목과 어울리는 작품 설명 문장을
한 문장 또는 두 문장 정도로 만들어 줘.
너무 어려운 말은 쓰지 말고, 초등학생 말투로 써 줘.`
    }
  ]
}

const COPYRIGHT_INFO = {
  teacherScript: `얘들아, 오늘 우리는 프랙탈 작품을 만들 때
AI 친구 프리에게 도움을 받았지?

그런데 중요한 건,

코드와 아이디어를 생각해 낸 사람은 바로 너희라는 거야.

프리는 우리가 부탁한 대로 도와주는 도구일 뿐이야.

그래서 작품을 발표할 때 이렇게 말해주면 좋아.
'이 작품은 제가 알고리즘을 생각하고,
제목은 AI 친구 프리가 도와줬어요.'

이렇게 말하는 것이 정직한 태도이고,
AI를 올바르게 사용하는 윤리야.`,
  questions: [
    '오늘 만든 프랙탈 작품의',
    '알고리즘을 생각한 사람 : (　 )',
    '코드를 입력하고 수정한 사람 : (　 )',
    '작품 제목을 도와준 사람/도구 : (　 )',
    '',
    'AI가 도와줬을 때, 우리가 꼭 지켜야 할 태도 2가지 쓰기',
    '',
    '예:',
    '- AI가 도와줬다고 솔직하게 말하기',
    '- AI가 준 내용을 그대로 베끼지 말고 내 생각을 넣어 바꾸기',
    '',
    '네가 생각하는 "AI를 똑똑하게(윤리적으로) 사용하는 방법"을 한 가지 적어 보세요.'
  ],
  exampleAnswers: [
    'AI가 도와줬다고 솔직하게 말하기',
    'AI가 준 내용을 그대로 베끼지 말고 내 생각을 넣어 바꾸기'
  ]
}

function Home() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [copiedPrompt, setCopiedPrompt] = useState(null)
  const [showCopyright, setShowCopyright] = useState(false)

  const copyToClipboard = (text, promptId) => {
    navigator.clipboard.writeText(text)
    setCopiedPrompt(promptId)
    setTimeout(() => setCopiedPrompt(null), 2000)
  }

  const categories = [
    { id: 'intro', name: '도입용 - 합동·대칭 + 프랙탈 연결', icon: '🎯' },
    { id: 'coding', name: 'VIBE 코딩 - 프랙탈 코드 생성', icon: '💻' },
    { id: 'debugging', name: '디버깅 - 코드 오류 찾기', icon: '🔧' },
    { id: 'artwork', name: '작품 제목 짓기', icon: '🎨' }
  ]

  return (
    <div className="pri-chatbot">
      <header className="pri-header">
        <div className="pri-character">
          <div className="pri-icon">🧚</div>
          <div className="pri-info">
            <h1>{PRI_CHARACTER.name}</h1>
            <p className="pri-description">{PRI_CHARACTER.description}</p>
            <p className="pri-intro">{PRI_CHARACTER.intro}</p>
          </div>
        </div>
        <button 
          className="copyright-btn"
          onClick={() => setShowCopyright(!showCopyright)}
        >
          {showCopyright ? '✕ 닫기' : '📚 저작권/윤리 교육'}
        </button>
      </header>

      {showCopyright && (
        <section className="copyright-section">
          <h2>📚 AI 저작권과 윤리 교육</h2>
          <div className="teacher-script">
            <h3>교사용 설명 스크립트</h3>
            <p>{COPYRIGHT_INFO.teacherScript}</p>
          </div>
          <div className="copyright-activity">
            <h3>학습지용 질문</h3>
            <div className="activity-questions">
              {COPYRIGHT_INFO.questions.map((q, idx) => (
                <p key={idx} className={q.startsWith('예:') ? 'example-label' : ''}>
                  {q}
                </p>
              ))}
            </div>
            <div className="example-answers">
              <h4>예시 답변:</h4>
              <ul>
                {COPYRIGHT_INFO.exampleAnswers.map((ans, idx) => (
                  <li key={idx}>{ans}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="teacher-intro-section">
        <h2>👩‍🏫 교사용 소개 스크립트</h2>
        <div className="script-box">
          <p>{PRI_CHARACTER.teacherIntro}</p>
          <button 
            className="copy-btn"
            onClick={() => copyToClipboard(PRI_CHARACTER.teacherIntro, 'teacher-intro')}
          >
            {copiedPrompt === 'teacher-intro' ? '✓ 복사됨!' : '📋 복사'}
          </button>
        </div>
      </section>

      <section className="prompts-section">
        <h2>📝 학생용 프롬프트 템플릿</h2>
        <p className="section-desc">
          아래 카테고리에서 원하는 프롬프트를 선택하여 복사한 후, AI 챗봇에 붙여넣어 사용하세요.
        </p>
        
        <div className="categories">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(
                selectedCategory === cat.id ? null : cat.id
              )}
            >
              <span className="category-icon">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {selectedCategory && (
          <div className="prompts-list">
            {PROMPTS[selectedCategory].map(prompt => (
              <div key={prompt.id} className="prompt-card">
                <div className="prompt-header">
                  <h3>
                    <span className="prompt-id">{prompt.id}</span>
                    {prompt.title}
                  </h3>
                  <button
                    className="copy-btn"
                    onClick={() => copyToClipboard(prompt.prompt, prompt.id)}
                  >
                    {copiedPrompt === prompt.id ? '✓ 복사됨!' : '📋 복사'}
                  </button>
                </div>
                <div className="prompt-content">
                  <pre>{prompt.prompt}</pre>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home




