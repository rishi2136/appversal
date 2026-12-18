import { FileText, Palette } from 'lucide-react'
import { useSurvey } from './context/SurveyContext'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { ContentEditor } from './components/content/ContentEditor'
import { StylingEditor } from './components/styling/StylingEditor'
import { LivePreview } from './components/preview/LivePreview'

export default function App() {
  const [state, dispatch] = useSurvey()
  const tabs = [['content', FileText, 'Content'], ['styling', Palette, 'Styling']]
  return <><Header/><div className="flex min-h-[calc(100vh-68px)]"><Sidebar/><main className="min-w-0 flex-1"><div className="flex h-[62px] items-end gap-6 border-b border-slate-200 bg-white px-5 sm:px-8">{tabs.map(([key, Icon, label])=><button key={key} className={`flex h-[46px] items-center gap-2 border-b-2 font-semibold ${state.tab===key?'border-brand text-brand-dark':'border-transparent text-slate-400'}`} onClick={()=>dispatch({type:'TAB',value:key})}><Icon size={16}/>{label}</button>)}</div><div className="mx-auto grid max-w-[1370px] gap-8 p-4 sm:p-8 lg:grid-cols-[minmax(470px,620px)_minmax(380px,1fr)]">{state.tab==='content'?<ContentEditor/>:<StylingEditor/>}<LivePreview/></div></main></div></>
}
