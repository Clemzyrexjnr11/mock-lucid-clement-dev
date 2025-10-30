export interface MenuItem {
  icon?: string;
  name: string;
  route: string;
  activeIcon?: string
  active?: boolean
  enabled: boolean;
  show: boolean;
  subMenu?: MenuItem[];
}

 export interface Iprofilemenu {
     icon:string,
     name:string,
     iconUrl:string,
     callbackfn:()=> void,
  }

  export type Iemptystate = {
    title:string;
    subtitle:string,
    iconUrl:string
  }

