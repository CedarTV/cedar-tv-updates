// Applies only to URLs supplied by the Radio Browser directory. Checking a URL
// never fetches it. The private audio element opens it only on user selection.
export function directRadioStream(raw, {canHLS=false, appOrigin=''}={}) {
  if(typeof raw!=='string'||raw.length>350||!/^https:\/\//i.test(raw)||
     /[^A-Za-z0-9_:/.~-]/.test(raw))return null;
  try{
    const u=new URL(raw);
    if(u.username||u.password||u.port||u.search||u.hash||u.origin===appOrigin||
       !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(u.hostname)||
       /(?:^|\.)(?:local|localhost|internal|lan|home|test|invalid|onion|somafm\.com)$/.test(u.hostname)||
       /(?:^|\/)(?:auth|token|signed|private)(?:\/|$)|[a-z0-9_-]{40,}/i.test(u.pathname)||
       /\.(?:m3u|pls|xspf|asx|sdp|html?|php|json|xml)$/i.test(u.pathname)||
       (!canHLS&&/\.m3u8$/i.test(u.pathname)))return null;
    return u.href;
  }catch{return null;}
}
