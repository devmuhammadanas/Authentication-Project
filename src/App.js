import './App.scss';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle'
import { ConfigProvider } from 'antd';
import '@ant-design/v5-patch-for-react-19';
import { globalConfig } from 'antd/es/config-provider';


import AppRoutes from './Pages/AppRoutes';
import AuthProvider, { useAuthContext } from './Context/Index';
import ScreenLoder from './Components/ScreenLoder';


function App() {

  const {screenLoding} = useAuthContext()
  console.log("Screenloding =>" , screenLoding)
  return (
    <>
      <ConfigProvider theme={{ token: { colorPrimary: '#134', }, }}>
        {
          screenLoding? <ScreenLoder />
          : <AppRoutes />
        }
      </ConfigProvider>
    </>
  );
}

export default App;
