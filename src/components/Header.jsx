import {logoApp} from "../assets/index";
import {Container} from "./Container";
import { Button } from "./Button";
import { ElispseBlueBlur } from "./theme/Header";
export const Header = () => {
  return (
    <div className="border-b border-stroke-1">
      <Container clasName={"relative bg-n-9"}>
        <div className="relative z-10 flex items-center justify-between py-4 lg:py-6">
    <img src={logoApp} width={104} height={32} alt="App_logo" />
    <Button theme="primary">Login</Button>
    </div>
    <ElispseBlueBlur/>
    </Container>
    </div>
  );
};
