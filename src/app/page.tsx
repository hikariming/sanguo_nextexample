'use client'

import { useState } from 'react'
import { Search, Book, Users, Quote, Star, ChevronRight, Menu, X } from 'lucide-react'

export default function RomanceOfThreeKingdoms() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigationItems = [
    { id: 'overview', label: '作品概述', icon: Book },
    { id: 'characters', label: '主要人物', icon: Users },
    { id: 'chapters', label: '章节目录', icon: Book },
    { id: 'quotes', label: '经典片段', icon: Quote }
  ]

  const mainCharacters = [
    { name: '刘备', title: '汉昭烈帝', description: '仁德之君，中山靖王之后', traits: ['仁德', '礼贤下士', '志向远大'] },
    { name: '关羽', title: '武圣', description: '义薄云天，忠义无双', traits: ['忠义', '勇武', '傲气'] },
    { name: '张飞', title: '燕人张翼德', description: '勇猛豪爽，粗中有细', traits: ['勇猛', '豪爽', '粗中有细'] },
    { name: '曹操', title: '魏武帝', description: '奸雄本色，治世能臣', traits: ['奸雄', '才华', '多疑'] },
    { name: '诸葛亮', title: '卧龙先生', description: '智谋超群，鞠躬尽瘁', traits: ['智慧', '忠诚', '谨慎'] },
    { name: '孙权', title: '东吴大帝', description: '江东之主，雄才大略', traits: ['雄才', '稳重', '善用人'] }
  ]

  const chapters = [
    { id: 1, title: '宴桃园豪杰三结义 斩黄巾英雄首立功', summary: '刘关张桃园结义，共赴国难' },
    { id: 2, title: '张翼德怒鞭督邮 何国舅谋诛宦竖', summary: '张飞怒打贪官，何进谋诛宦官' },
    { id: 3, title: '议温明董卓叱丁原 馈金珠李肃说吕布', summary: '董卓专权，吕布背叛丁原' },
    { id: 4, title: '废汉帝陈留践位 谋董贼孟德献刀', summary: '董卓废帝，曹操刺杀未遂' },
    { id: 5, title: '发矫诏诸镇应曹公 破关兵三英战吕布', summary: '诸侯讨董，三英战吕布' }
  ]

  const classicQuotes = [
    { text: '滚滚长江东逝水，浪花淘尽英雄。是非成败转头空。', source: '开篇词' },
    { text: '宁教我负天下人，休教天下人负我。', source: '曹操' },
    { text: '鞠躬尽瘁，死而后已。', source: '诸葛亮' },
    { text: '既生瑜，何生亮！', source: '周瑜' },
    { text: '天下大势，分久必合，合久必分。', source: '开篇语' }
  ]

  const filteredCharacters = mainCharacters.filter(char =>
    char.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    char.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredChapters = chapters.filter(chapter =>
    chapter.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chapter.summary.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-800 to-red-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                <Book className="w-6 h-6 text-red-900" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">三国演义</h1>
                <p className="text-red-200 text-sm">罗贯中 著</p>
              </div>
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Navigation */}
          <nav className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block mt-6`}>
            <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-yellow-500 text-red-900'
                        : 'hover:bg-red-700 text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>
          </nav>
        </div>
      </header>

      {/* Search Bar */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="搜索人物或章节..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
                <Star className="w-8 h-8 text-yellow-500 mr-3" />
                作品概述
              </h2>
              
              <div className="prose prose-lg max-w-none">
                <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">基本信息</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p><strong>作者：</strong>罗贯中</p>
                      <p><strong>成书年代：</strong>元末明初</p>
                      <p><strong>体裁：</strong>历史演义小说</p>
                    </div>
                    <div>
                      <p><strong>回数：</strong>120回</p>
                      <p><strong>历史背景：</strong>东汉末年至西晋初年</p>
                      <p><strong>主要内容：</strong>魏、蜀、吴三国鼎立</p>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">作品背景</h3>
                  <p className="text-gray-700 leading-relaxed">
                    《三国演义》是中国古典四大名著之一，描写了从东汉末年到西晋初年之间近百年的历史风云，
                    以描写战争为主，诉说了东汉末年的群雄割据混战和魏、蜀、吴三国之间的政治和军事斗争，
                    最终司马炎一统三国，建立晋朝的故事。
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">开篇词</h3>
                  <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-500">
                    <p className="text-gray-700 italic leading-relaxed">
                      滚滚长江东逝水，浪花淘尽英雄。是非成败转头空。<br/>
                      青山依旧在，几度夕阳红。白发渔樵江渚上，惯<br/>
                      看秋月春风。一壶浊酒喜相逢。古今多少事，都付<br/>
                      笑谈中。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Characters Tab */}
        {activeTab === 'characters' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <Users className="w-8 h-8 text-yellow-500 mr-3" />
              主要人物
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCharacters.map((character, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                      {character.name[0]}
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-800">{character.name}</h3>
                      <p className="text-gray-600">{character.title}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{character.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {character.traits.map((trait, traitIndex) => (
                      <span key={traitIndex} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Chapters Tab */}
        {activeTab === 'chapters' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <Book className="w-8 h-8 text-yellow-500 mr-3" />
              章节目录
            </h2>
            
            <div className="space-y-4">
              {filteredChapters.map((chapter) => (
                <div key={chapter.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                      {chapter.id}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{chapter.title}</h3>
                      <p className="text-gray-600">{chapter.summary}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quotes Tab */}
        {activeTab === 'quotes' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <Quote className="w-8 h-8 text-yellow-500 mr-3" />
              经典片段
            </h2>
            
            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
              {classicQuotes.map((quote, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start space-x-4">
                    <Quote className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-800 text-lg italic mb-3">"{quote.text}"</p>
                      <p className="text-gray-600 text-sm">—— {quote.source}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-red-800 to-red-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-red-200">© 2024 三国演义介绍页面</p>
            <p className="text-red-300 text-sm mt-2">中国古典文学名著</p>
          </div>
        </div>
      </footer>
    </div>
  )
}