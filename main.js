const {app,BrowserWindow,Menu}=require('electron');
app.whenReady().then(()=>{Menu.setApplicationMenu(null);
const w=new BrowserWindow({width:1280,height:800,backgroundColor:'#0a0f19',autoHideMenuBar:true,icon:__dirname+'/icon.png'});
w.loadFile('index.html');});
app.on('window-all-closed',()=>app.quit());
