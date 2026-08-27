import * as AppModule from '../native-src/App';

const NativeApp = AppModule.default ?? AppModule.App;

export default function Index() {
  return <NativeApp />;
}
