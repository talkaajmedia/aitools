export function ThemeScript() {
  const script = `try{var t=localStorage.getItem('ft-theme');if(t==='light'){document.documentElement.setAttribute('data-theme','light')}}catch(e){}`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
