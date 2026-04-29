import { useState, useEffect } from "react";

/* ─── Paleta exacta ──────────────────────────────────────────
   Mushroom  #e1dcd9  → fondos claros, textos sobre oscuro
   Elephant  #8f8681  → textos secundarios, bordes
   Thatch    #a67f78  → acento principal (botones, badges, links)
   Gunmetal  #32435f  → fondo header/footer, textos primarios
   ──────────────────────────────────────────────────────────── */
const C = {
  mushroom : "#e1dcd9",
  elephant : "#8f8681",
  thatch   : "#a67f78",
  gunmetal : "#32435f",
  white    : "#ffffff",
  offwhite : "#f0ebe8",
  light    : "#e1dcd9",
  dark     : "#1e2936",
};

const products = [
  { id:1,  name:"Gel UV Rosa Nude",       category:"Geles",       price:12500, rating:4.8, reviews:24, stock:3,  badge:"Más vendido", discount:0,  color:"#a67f78", description:"Gel de alta pigmentación con acabado espejo. Larga duración 3–4 semanas sin astillarse." },
  { id:2,  name:"Set Limas Profesional",  category:"Herramientas",price:8900,  rating:4.6, reviews:18, stock:30, badge:null,          discount:15, color:"#8f8681", description:"Set de 6 limas de diferentes granos para acabado perfecto en naturales y acrílico." },
  { id:3,  name:"Lámpara UV/LED 48W",     category:"Equipos",     price:45000, rating:4.9, reviews:56, stock:8,  badge:"Premium",     discount:0,  color:"#32435f", description:"Lámpara profesional de curado rápido con temporizador 30/60/90s y sensor de movimiento." },
  { id:4,  name:"Acrílico Transparente",  category:"Acrílico",    price:18000, rating:4.7, reviews:32, stock:20, badge:null,          discount:0,  color:"#e1dcd9", description:"Polvo acrílico de alta calidad con auto-nivelación para extensiones impecables." },
  { id:5,  name:"Top Coat Ultra Gloss",   category:"Geles",       price:9500,  rating:4.5, reviews:41, stock:25, badge:null,          discount:10, color:"#8f8681", description:"Sello final ultra brillante tipo espejo, resistente a rayones y manchas UV." },
  { id:6,  name:"Pincel Kolinsky #8",     category:"Herramientas",price:22000, rating:4.9, reviews:15, stock:2,  badge:"Exclusivo",   discount:0,  color:"#32435f", description:"Pincel profesional de pelo kolinsky 100% natural, mango ergonómico de madera." },
  { id:7,  name:"Gel Builder Nude",       category:"Geles",       price:16500, rating:4.7, reviews:29, stock:18, badge:null,          discount:0,  color:"#a67f78", description:"Gel constructor autonivelante para extensiones y refuerzo de uñas naturales." },
  { id:8,  name:"Monómero Premium 250ml", category:"Acrílico",    price:24000, rating:4.8, reviews:22, stock:10, badge:"Pro",         discount:0,  color:"#32435f", description:"Monómero de baja odorización con inhibidor UV, secado rápido y duradero." },
  { id:9,  name:"Kit Nail Art Foils ×50", category:"Decoración",  price:11000, rating:4.4, reviews:38, stock:50, badge:null,          discount:20, color:"#8f8681", description:"Set de 50 foils metálicos y holográficos para diseños de alta moda." },
  { id:10, name:"Removedor Gel 250ml",    category:"Cuidado",     price:7500,  rating:4.3, reviews:17, stock:35, badge:null,          discount:0,  color:"#e1dcd9", description:"Removedor sin acetona, fórmula suave con aceite de argán para proteger la cutícula." },
  { id:11, name:"Pigmento Cromado Plata", category:"Decoración",  price:13500, rating:4.8, reviews:44, stock:22, badge:"Trending",    discount:0,  color:"#8f8681", description:"Polvo cromado efecto espejo metálico intenso, compatible con todos los geles." },
  { id:12, name:"Base Coat Fortifying",   category:"Cuidado",     price:10500, rating:4.6, reviews:33, stock:28, badge:null,          discount:0,  color:"#e1dcd9", description:"Base endurecedora con queratina y calcio para uñas frágiles y quebradizas." },
];

const categories = ["Todos","Geles","Acrílico","Herramientas","Equipos","Decoración","Cuidado"];

const testimonials = [
  { name:"Valentina M.", city:"Bogotá",   rating:5, text:"La mejor tienda de insumos que he encontrado. La lámpara UV llegó rápido y la calidad es impresionante.", avatar:"V" },
  { name:"Carolina R.",  city:"Medellín", rating:5, text:"Los geles duran más de 4 semanas sin despegarse. El envío fue súper rápido y el empaque muy cuidadoso.",  avatar:"C" },
  { name:"Daniela F.",   city:"Cali",     rating:5, text:"Compré el set de limas y el pincel Kolinsky y son de nivel profesional. Mis clientas lo notan.",           avatar:"D" },
];

const initOrders = [
  { id:"ORD-2026-001", date:"20 Abr 2026", status:"Entregado", total:45000, items:["Gel UV Rosa Nude","Top Coat Ultra Gloss"], tracking:"CT123456789CO" },
  { id:"ORD-2026-002", date:"25 Abr 2026", status:"En camino", total:67000, items:["Lámpara UV/LED 48W"],                      tracking:"CT987654321CO" },
];

const initReviews = {
  1:[{ user:"María G.",    rating:5, comment:"Excelente color, dura muchísimo sin astillarse.",         date:"10 Abr 2026" }],
  3:[{ user:"Carolina R.", rating:5, comment:"La mejor lámpara que he comprado, cura en 30 segundos.", date:"15 Abr 2026" }],
};

/* ─── CSS ────────────────────────────────────────────────── */
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{font-family:'DM Sans',sans-serif;background:#f0ebe8;-webkit-text-size-adjust:100%;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}
  @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
  .card-h:hover{transform:translateY(-3px);box-shadow:0 16px 40px rgba(50,67,95,0.15)!important;}
  .btn-h:hover{opacity:0.87;transform:translateY(-1px);}
  input:focus,textarea:focus,select:focus{border-color:#a67f78!important;box-shadow:0 0 0 3px rgba(166,127,120,0.18)!important;outline:none;}
  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:#f0ebe8;}
  ::-webkit-scrollbar-thumb{background:#8f8681;border-radius:4px;}
  .hscroll{display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:2px;}
  .hscroll::-webkit-scrollbar{display:none;}
  .mob-hide{display:flex;}.mob-show{display:none;}
  .prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px;}
  .feat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;}
  .test-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
  .footer-cols{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:40px;}
  .cart-layout{display:grid;grid-template-columns:1fr 300px;gap:22px;}
  .checkout-layout{display:grid;grid-template-columns:1fr 270px;gap:22px;}
  .rel-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
  .sp{padding:60px 64px;}.hp{padding:80px 64px;}.pp{padding:36px 32px 48px;}
  .hb{padding:0 32px;height:64px;}.tb{padding:6px 32px;}
  .ht{font-size:52px;line-height:1.1;}.st{font-size:36px;}
  @media(max-width:960px){
    .feat-grid{grid-template-columns:repeat(2,1fr);}
    .test-grid{grid-template-columns:1fr;}
    .footer-cols{grid-template-columns:1fr 1fr;gap:28px;}
    .cart-layout,.checkout-layout{grid-template-columns:1fr;}
    .sp{padding:48px 28px;}.hp{padding:56px 28px;}
    .ht{font-size:36px;}.st{font-size:28px;}
  }
  @media(max-width:600px){
    .mob-hide{display:none!important;}.mob-show{display:flex!important;}
    .prod-grid{grid-template-columns:1fr;gap:10px;}
    .feat-grid{grid-template-columns:1fr;gap:10px;}
    .footer-cols{grid-template-columns:1fr;}
    .sp{padding:36px 16px;}.hp{padding:36px 16px 44px;}.pp{padding:20px 16px 100px;}
    .hb{padding:0 16px;height:56px;}.tb{padding:5px 16px;}
    .ht{font-size:27px;line-height:1.18;}.st{font-size:22px;}
    .mrow{flex-direction:column!important;}
    .mrow>button:last-child{width:100%!important;}
  }
`;

/* ─── Helpers ─────────────────────────────────────────────── */
function useIsMobile() {
  const [m,setM]=useState(false);
  useEffect(()=>{ const fn=()=>setM(window.innerWidth<=600); fn(); window.addEventListener("resize",fn); return()=>window.removeEventListener("resize",fn); },[]);
  return m;
}

function Stars({rating,size=13,interactive=false,onRate}){
  return(
    <span style={{display:"inline-flex",gap:1}}>
      {[1,2,3,4,5].map(s=>(
        <span key={s} onClick={()=>interactive&&onRate&&onRate(s)}
          style={{color:s<=Math.round(rating)?C.thatch:C.light,fontSize:size,cursor:interactive?"pointer":"default",transition:"color 0.15s"}}>★</span>
      ))}
    </span>
  );
}

function Toast({message,onClose}){
  useEffect(()=>{const t=setTimeout(onClose,2600);return()=>clearTimeout(t);},[]);
  return(
    <div style={{position:"fixed",bottom:16,right:16,left:16,background:C.gunmetal,color:C.mushroom,padding:"14px 20px",borderRadius:14,zIndex:9999,fontSize:14,fontFamily:"'DM Sans',sans-serif",boxShadow:`0 12px 40px ${C.gunmetal}55`,display:"flex",alignItems:"center",gap:10,animation:"fadeUp 0.3s ease",maxWidth:380,margin:"0 auto"}}>
      <span style={{color:C.thatch,fontWeight:700,fontSize:16}}>✓</span>{message}
    </div>
  );
}

function ProductCard({product,onView,onAdd,onWish,wished,mob}){
  const price=product.discount?Math.round(product.price*(1-product.discount/100)):product.price;
  const low=product.stock<=3;
  return(
    <div className="card-h" onClick={()=>onView(product)} style={{background:C.white,borderRadius:16,overflow:"hidden",cursor:"pointer",transition:"all 0.28s ease",border:`1px solid ${C.light}`,display:"flex",flexDirection:mob?"row":"column",boxShadow:`0 2px 10px ${C.gunmetal}0d`}}>
      {/* Swatch */}
      <div style={{width:mob?108:"100%",height:mob?"auto":118,minHeight:mob?108:"auto",background:`linear-gradient(135deg,${product.color}33,${product.color}99)`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",flexShrink:0}}>
        <div style={{width:mob?36:50,height:mob?36:50,borderRadius:"50%",background:product.color,boxShadow:`0 6px 20px ${product.color}77`}}/>
        <div style={{position:"absolute",top:7,left:7,display:"flex",flexDirection:"column",gap:3}}>
          {product.badge&&<span style={{background:C.thatch,color:C.white,fontSize:8,fontWeight:800,padding:"2px 7px",borderRadius:4,textTransform:"uppercase",letterSpacing:0.4}}>{product.badge}</span>}
          {product.discount>0&&<span style={{background:C.gunmetal,color:C.mushroom,fontSize:8,fontWeight:800,padding:"2px 7px",borderRadius:4}}>-{product.discount}%</span>}
          {low&&<span style={{background:C.thatch,color:C.white,fontSize:8,fontWeight:800,padding:"2px 7px",borderRadius:4}}>¡Solo {product.stock}!</span>}
        </div>
        <button onClick={e=>{e.stopPropagation();onWish(product);}} style={{position:"absolute",top:7,right:7,background:wished?C.thatch:`${C.white}ee`,border:"none",width:28,height:28,borderRadius:"50%",cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s"}}>
          <span style={{color:wished?C.white:C.thatch}}>{wished?"♥":"♡"}</span>
        </button>
      </div>
      {/* Info */}
      <div style={{padding:mob?"12px 14px":"13px 14px 15px",flex:1,display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
        <div>
          <div style={{fontSize:9,color:C.thatch,fontWeight:700,textTransform:"uppercase",letterSpacing:1.2,marginBottom:3}}>{product.category}</div>
          <div style={{fontSize:mob?13:14,fontWeight:600,color:C.gunmetal,fontFamily:"'Cormorant Garamond',serif",lineHeight:1.3,marginBottom:4}}>{product.name}</div>
          {!mob&&<div style={{display:"flex",alignItems:"center",gap:5,marginBottom:8}}><Stars rating={product.rating} size={11}/><span style={{fontSize:11,color:C.elephant}}>({product.reviews})</span></div>}
        </div>
        <div>
          <div style={{display:"flex",alignItems:"baseline",gap:6,marginBottom:10}}>
            <span style={{fontSize:mob?15:17,fontWeight:700,color:C.gunmetal,fontFamily:"'Cormorant Garamond',serif"}}>${price.toLocaleString()}</span>
            {product.discount>0&&<span style={{fontSize:11,color:C.elephant,textDecoration:"line-through"}}>${product.price.toLocaleString()}</span>}
          </div>
          <button className="btn-h" onClick={e=>{e.stopPropagation();onAdd(product);}} style={{background:C.gunmetal,color:C.mushroom,border:"none",padding:mob?"9px 0":"10px 0",borderRadius:9,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:12,fontWeight:600,transition:"all 0.2s",width:"100%"}}>
            {mob?"Agregar":"Agregar al carrito"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── App ─────────────────────────────────────────────────── */
export default function NailStore(){
  const [view,setView]     =useState("home");
  const [cart,setCart]     =useState([]);
  const [wish,setWish]     =useState([]);
  const [sel,setSel]       =useState(null);
  const [cat,setCat]       =useState("Todos");
  const [q,setQ]           =useState("");
  const [sort,setSort]     =useState("default");
  const [orders,setOrders] =useState(initOrders);
  const [revs,setRevs]     =useState(initReviews);
  const [toast,setToast]   =useState(null);
  const [step,setStep]     =useState(1);
  const [rvf,setRvf]       =useState({rating:5,comment:""});
  const [menu,setMenu]     =useState(false);
  const mob=useIsMobile();

  const msg    =m=>setToast(m);
  const navTo  =v=>{setView(v);setMenu(false);window.scrollTo(0,0);};
  const price  =p=>p.discount?Math.round(p.price*(1-p.discount/100)):p.price;
  const cQty   =cart.reduce((s,i)=>s+i.qty,0);
  const sub    =cart.reduce((s,i)=>s+price(i)*i.qty,0);
  const ship   =sub>=80000?0:8000;

  const addCart=p=>{setCart(prev=>{const ex=prev.find(i=>i.id===p.id);return ex?prev.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...prev,{...p,qty:1}];});msg(`${p.name} agregado ✓`);};
  const rmCart =id=>setCart(p=>p.filter(i=>i.id!==id));
  const updQty =(id,q)=>q<1?rmCart(id):setCart(p=>p.map(i=>i.id===id?{...i,qty:q}:i));
  const togW   =p=>setWish(prev=>prev.find(i=>i.id===p.id)?prev.filter(i=>i.id!==p.id):[...prev,p]);

  const filtered=products
    .filter(p=>cat==="Todos"||p.category===cat)
    .filter(p=>p.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a,b)=>sort==="price-asc"?a.price-b.price:sort==="price-desc"?b.price-a.price:sort==="rating"?b.rating-a.rating:sort==="discount"?b.discount-a.discount:0);

  /* Header */
  const Header=()=>(
    <header style={{background:C.gunmetal,position:"sticky",top:0,zIndex:200,boxShadow:`0 4px 20px ${C.dark}44`}}>
      <div className="mob-hide tb" style={{background:C.thatch,justifyContent:"space-between",alignItems:"center"}}>
        <span style={{color:C.mushroom,fontSize:12,fontWeight:500}}>🚚 Envío gratis en compras mayores a $80.000</span>
        <div style={{display:"flex",gap:18,alignItems:"center"}}>
          <a href="https://wa.me/573001234567" target="_blank" rel="noreferrer" style={{color:C.mushroom,fontSize:12,textDecoration:"none"}}>📱 WhatsApp</a>
          <span style={{color:`${C.mushroom}55`}}>|</span>
          <span style={{color:C.mushroom,fontSize:12}}>Lun–Sáb 8am–6pm</span>
        </div>
      </div>
      <div className="hb" style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div onClick={()=>navTo("home")} style={{cursor:"pointer"}}>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,fontWeight:700,color:C.mushroom,letterSpacing:2,lineHeight:1}}>NailPro</div>
          <div style={{fontSize:8,color:C.thatch,letterSpacing:4,textTransform:"uppercase"}}>Studio Supply</div>
        </div>
        <nav className="mob-hide" style={{gap:2}}>
          {[["home","Inicio"],["shop","Tienda"],["orders","Pedidos"],["wishlist","Favoritos"]].map(([v,l])=>(
            <button key={v} onClick={()=>navTo(v)} style={{background:"none",border:"none",borderBottom:view===v?`2px solid ${C.thatch}`:"2px solid transparent",color:view===v?C.mushroom:C.elephant,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:view===v?600:400,padding:"6px 14px",transition:"all 0.2s"}}>{l}</button>
          ))}
        </nav>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <button onClick={()=>navTo("cart")} className="btn-h" style={{background:C.thatch,color:C.white,border:"none",padding:"9px 16px",borderRadius:10,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:6,transition:"all 0.2s",position:"relative"}}>
            🛒{!mob&&" Carrito"}
            {cQty>0&&<span style={{background:C.gunmetal,color:C.mushroom,borderRadius:"50%",width:18,height:18,fontSize:10,display:"inline-flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>{cQty}</span>}
          </button>
          <button className="mob-show" onClick={()=>setMenu(o=>!o)} style={{background:"none",border:"none",color:C.mushroom,fontSize:22,cursor:"pointer",padding:"4px",display:"none"}}>{menu?"✕":"☰"}</button>
        </div>
      </div>
      {menu&&(
        <div style={{background:C.dark,padding:"8px 0",borderTop:`1px solid ${C.gunmetal}`}}>
          {[["home","🏠 Inicio"],["shop","🛍 Tienda"],["orders","📦 Pedidos"],["wishlist","❤️ Favoritos"]].map(([v,l])=>(
            <button key={v} onClick={()=>navTo(v)} style={{display:"block",width:"100%",background:view===v?`${C.thatch}22`:"none",border:"none",borderLeft:view===v?`3px solid ${C.thatch}`:"3px solid transparent",color:view===v?C.mushroom:C.elephant,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:15,padding:"13px 24px",textAlign:"left"}}>{l}</button>
          ))}
        </div>
      )}
    </header>
  );

  /* Home */
  const Home=()=>(
    <div>
      {/* Hero — Gunmetal bg */}
      <div className="hp" style={{background:`linear-gradient(135deg,${C.gunmetal} 0%,#2a3a52 60%,${C.dark} 100%)`,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-60,right:-60,width:260,height:260,borderRadius:"50%",background:`${C.thatch}18`,pointerEvents:"none"}}/>
        <div style={{maxWidth:560,animation:"fadeUp 0.7s ease"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,background:`${C.thatch}25`,border:`1px solid ${C.thatch}44`,borderRadius:20,padding:"5px 14px",marginBottom:20}}>
            <span style={{width:6,height:6,background:C.thatch,borderRadius:"50%",display:"inline-block"}}/>
            <span style={{color:C.mushroom,fontSize:11,fontWeight:500}}>Envíos a toda Colombia</span>
          </div>
          <h1 className="ht" style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,color:C.mushroom,marginBottom:16}}>
            Insumos de uñas<br/><em style={{color:C.thatch,fontStyle:"italic"}}>de nivel profesional</em>
          </h1>
          <p style={{color:C.elephant,fontSize:mob?14:16,lineHeight:1.75,marginBottom:28,maxWidth:420}}>
            Todo lo que necesitas para crear diseños impecables. Geles, acrílicos, herramientas y decoración para nail artists exigentes.
          </p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            <button onClick={()=>navTo("shop")} className="btn-h" style={{background:C.thatch,color:C.white,border:"none",padding:"13px 28px",borderRadius:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,transition:"all 0.2s"}}>Ver catálogo →</button>
            <a href="https://wa.me/573001234567" target="_blank" rel="noreferrer" style={{background:"transparent",color:C.mushroom,border:`1.5px solid ${C.elephant}55`,padding:"13px 22px",borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:14,textDecoration:"none",display:"inline-flex",alignItems:"center",gap:8}}>📱 WhatsApp</a>
          </div>
        </div>
      </div>

      {/* Trust bar — White bg, Elephant text */}
      <div style={{background:C.white,padding:"14px 24px",borderBottom:`1px solid ${C.light}`}}>
        <div className="hscroll" style={{justifyContent:mob?"flex-start":"center",maxWidth:900,margin:"0 auto"}}>
          {[["🛡️","Pago seguro"],["🚚","Envío rastreado"],["↩️","Devoluciones"],["⭐","Rating 4.8"],["💬","Soporte WA"]].map(([ic,tx])=>(
            <div key={tx} style={{display:"flex",alignItems:"center",gap:6,color:C.elephant,fontSize:12,fontWeight:500,whiteSpace:"nowrap",flexShrink:0,padding:"0 8px"}}>
              <span style={{fontSize:15}}>{ic}</span>{tx}
            </div>
          ))}
        </div>
      </div>

      {/* Más vendidos — Offwhite bg */}
      <div className="sp" style={{background:C.offwhite}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{fontSize:10,color:C.thatch,fontWeight:700,letterSpacing:3,textTransform:"uppercase",marginBottom:8}}>Selección especial</div>
          <h2 className="st" style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,color:C.gunmetal}}>Más vendidos</h2>
        </div>
        <div className="feat-grid" style={{maxWidth:1100,margin:"0 auto"}}>
          {products.filter(p=>p.badge).map(p=>(
            <ProductCard key={p.id} product={p} onView={setSel} onAdd={addCart} onWish={togW} wished={wish.some(w=>w.id===p.id)} mob={mob}/>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:28}}>
          <button onClick={()=>navTo("shop")} className="btn-h" style={{background:C.gunmetal,color:C.mushroom,border:"none",padding:"12px 30px",borderRadius:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,transition:"all 0.2s"}}>Ver todos los productos</button>
        </div>
      </div>

      {/* Testimonios — Gunmetal bg */}
      <div className="sp" style={{background:C.gunmetal}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{fontSize:10,color:C.thatch,fontWeight:700,letterSpacing:3,textTransform:"uppercase",marginBottom:8}}>Lo que dicen nuestras clientas</div>
          <h2 className="st" style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,color:C.mushroom}}>Testimonios reales</h2>
        </div>
        <div className="test-grid" style={{maxWidth:1000,margin:"0 auto"}}>
          {testimonials.map((t,i)=>(
            <div key={i} style={{background:`${C.white}08`,border:`1px solid ${C.elephant}33`,borderRadius:18,padding:"24px 20px"}}>
              <Stars rating={t.rating} size={15}/>
              <p style={{color:C.mushroom,fontSize:14,lineHeight:1.8,margin:"12px 0 18px",fontStyle:"italic",fontFamily:"'Cormorant Garamond',serif"}}>"{t.text}"</p>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:36,height:36,borderRadius:"50%",background:C.thatch,display:"flex",alignItems:"center",justifyContent:"center",color:C.white,fontWeight:700,fontSize:14,flexShrink:0}}>{t.avatar}</div>
                <div>
                  <div style={{color:C.mushroom,fontWeight:600,fontSize:14}}>{t.name}</div>
                  <div style={{color:C.elephant,fontSize:12}}>{t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer — Dark bg */}
      <footer style={{background:C.dark,padding:mob?"36px 16px 24px":"48px 64px 28px"}}>
        <div className="footer-cols" style={{maxWidth:1100,margin:"0 auto",paddingBottom:28,borderBottom:`1px solid ${C.elephant}33`}}>
          <div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,fontWeight:700,color:C.mushroom,letterSpacing:2,marginBottom:4}}>NailPro</div>
            <div style={{fontSize:8,color:C.thatch,letterSpacing:4,textTransform:"uppercase",marginBottom:14}}>Studio Supply</div>
            <p style={{color:C.elephant,fontSize:13,lineHeight:1.7,maxWidth:230}}>Insumos profesionales para nail artists apasionadas por la excelencia.</p>
            <div style={{display:"flex",gap:10,marginTop:16}}>
              {["Ig","Tk","Fb"].map(s=>(
                <div key={s} style={{width:32,height:32,borderRadius:"50%",background:`${C.elephant}22`,border:`1px solid ${C.elephant}44`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:10,color:C.elephant,fontWeight:700}}>{s}</div>
              ))}
            </div>
          </div>
          {[{title:"Tienda",links:["Geles","Acrílico","Herramientas","Decoración"]},{title:"Soporte",links:["WhatsApp","Rastrear pedido","Devoluciones","FAQ"]},{title:"Legal",links:["Términos","Privacidad","Cookies","Garantías"]}].map(col=>(
            <div key={col.title}>
              <div style={{color:C.mushroom,fontWeight:600,fontSize:11,letterSpacing:1,textTransform:"uppercase",marginBottom:14}}>{col.title}</div>
              {col.links.map(l=><div key={l} style={{color:C.elephant,fontSize:13,marginBottom:9,cursor:"pointer"}}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:18,maxWidth:1100,margin:"0 auto",flexWrap:"wrap",gap:8}}>
          <span style={{color:C.elephant,fontSize:12}}>© 2026 NailPro Studio Supply. Todos los derechos reservados.</span>
          <span style={{color:C.elephant,fontSize:12}}>Hecho con ♥ en Colombia</span>
        </div>
      </footer>
    </div>
  );

  /* Shop */
  const Shop=()=>(
    <div className="pp" style={{maxWidth:1200,margin:"0 auto"}}>
      <div style={{marginBottom:22}}>
        <div style={{fontSize:10,color:C.thatch,fontWeight:700,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>Catálogo completo</div>
        <h2 className="st" style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,color:C.gunmetal}}>Todos los productos</h2>
      </div>
      <div style={{display:"flex",gap:10,marginBottom:14,flexWrap:"wrap"}}>
        <div style={{position:"relative",flex:1,minWidth:180}}>
          <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:C.elephant,fontSize:14}}>🔍</span>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar producto..." style={{width:"100%",padding:"10px 14px 10px 36px",border:`1px solid ${C.light}`,borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:14,background:C.white,color:C.gunmetal,transition:"all 0.2s"}}/>
        </div>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{padding:"10px 14px",border:`1px solid ${C.light}`,borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:13,background:C.white,cursor:"pointer",color:C.gunmetal}}>
          <option value="default">Ordenar...</option>
          <option value="price-asc">Menor precio</option>
          <option value="price-desc">Mayor precio</option>
          <option value="rating">Mejor calificación</option>
          <option value="discount">Mayor descuento</option>
        </select>
      </div>
      <div className="hscroll" style={{marginBottom:20}}>
        {categories.map(c=>(
          <button key={c} onClick={()=>setCat(c)} style={{background:cat===c?C.gunmetal:C.white,color:cat===c?C.mushroom:C.elephant,border:`1px solid ${cat===c?C.gunmetal:C.light}`,padding:"7px 17px",borderRadius:20,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:cat===c?600:400,transition:"all 0.2s",whiteSpace:"nowrap",flexShrink:0}}>{c}</button>
        ))}
      </div>
      <div style={{color:C.elephant,fontSize:13,marginBottom:14}}>{filtered.length} producto{filtered.length!==1?"s":""}</div>
      {filtered.length===0?(
        <div style={{textAlign:"center",padding:"60px 0",color:C.elephant}}><div style={{fontSize:40,marginBottom:14}}>🔍</div><p>Sin resultados para "{q}"</p></div>
      ):(
        <div className="prod-grid">{filtered.map(p=><ProductCard key={p.id} product={p} onView={setSel} onAdd={addCart} onWish={togW} wished={wish.some(w=>w.id===p.id)} mob={mob}/>)}</div>
      )}
    </div>
  );

  /* Cart */
  const Cart=()=>(
    <div className="pp" style={{maxWidth:860,margin:"0 auto"}}>
      <div style={{marginBottom:22}}>
        <div style={{fontSize:10,color:C.thatch,fontWeight:700,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>Tu selección</div>
        <h2 className="st" style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,color:C.gunmetal}}>Carrito</h2>
      </div>
      {cart.length===0?(
        <div style={{textAlign:"center",padding:"60px 0"}}>
          <div style={{fontSize:52,marginBottom:16}}>🛒</div>
          <p style={{color:C.elephant,fontSize:16,marginBottom:22}}>Tu carrito está vacío</p>
          <button onClick={()=>navTo("shop")} className="btn-h" style={{background:C.gunmetal,color:C.mushroom,border:"none",padding:"12px 28px",borderRadius:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,transition:"all 0.2s"}}>Ver catálogo</button>
        </div>
      ):(
        <div className="cart-layout">
          <div>
            {cart.map(item=>{
              const p=price(item);
              return(
                <div key={item.id} style={{background:C.white,borderRadius:14,padding:"13px 16px",marginBottom:10,display:"flex",alignItems:"center",gap:12,border:`1px solid ${C.light}`,flexWrap:"wrap"}}>
                  <div style={{width:42,height:42,borderRadius:10,background:`${item.color}44`,flexShrink:0}}/>
                  <div style={{flex:1,minWidth:110}}>
                    <div style={{fontWeight:600,color:C.gunmetal,fontSize:14}}>{item.name}</div>
                    <div style={{fontSize:12,color:C.elephant}}>{item.category}</div>
                    {item.discount>0&&<div style={{fontSize:11,color:C.thatch,fontWeight:600}}>-{item.discount}% descuento</div>}
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:7}}>
                    <button onClick={()=>updQty(item.id,item.qty-1)} style={{background:C.offwhite,border:`1px solid ${C.light}`,width:28,height:28,borderRadius:7,cursor:"pointer",fontSize:14,color:C.gunmetal,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
                    <span style={{fontWeight:700,minWidth:20,textAlign:"center",color:C.gunmetal}}>{item.qty}</span>
                    <button onClick={()=>updQty(item.id,item.qty+1)} style={{background:C.offwhite,border:`1px solid ${C.light}`,width:28,height:28,borderRadius:7,cursor:"pointer",fontSize:14,color:C.gunmetal,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
                  </div>
                  <div style={{fontWeight:700,color:C.gunmetal,minWidth:75,textAlign:"right",fontFamily:"'Cormorant Garamond',serif",fontSize:17}}>${(p*item.qty).toLocaleString()}</div>
                  <button onClick={()=>rmCart(item.id)} style={{background:"none",border:"none",color:C.thatch,cursor:"pointer",fontSize:16,padding:4}}>✕</button>
                </div>
              );
            })}
          </div>
          {/* Resumen */}
          <div style={{background:C.white,borderRadius:18,padding:22,border:`1px solid ${C.light}`,alignSelf:"start"}}>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:700,color:C.gunmetal,marginBottom:18}}>Resumen</h3>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:9,color:C.elephant,fontSize:14}}><span>Subtotal</span><span>${sub.toLocaleString()}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:14,color:C.elephant,fontSize:14}}>
              <span>Envío</span><span style={{color:ship===0?C.thatch:C.gunmetal,fontWeight:600}}>{ship===0?"Gratis ✓":"$"+ship.toLocaleString()}</span>
            </div>
            {sub<80000&&<div style={{background:`${C.thatch}15`,border:`1px solid ${C.thatch}33`,borderRadius:9,padding:"9px 12px",marginBottom:12,fontSize:12,color:C.thatch}}>Agrega ${(80000-sub).toLocaleString()} más para envío gratis 🎁</div>}
            <div style={{borderTop:`1px solid ${C.light}`,paddingTop:12,display:"flex",justifyContent:"space-between",marginBottom:18}}>
              <strong style={{color:C.gunmetal,fontSize:15}}>Total</strong>
              <strong style={{fontFamily:"'Cormorant Garamond',serif",color:C.gunmetal,fontSize:22}}>${(sub+ship).toLocaleString()}</strong>
            </div>
            <button onClick={()=>navTo("checkout")} className="btn-h" style={{background:C.thatch,color:C.white,border:"none",padding:"13px 0",borderRadius:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,transition:"all 0.2s",width:"100%"}}>Finalizar compra →</button>
          </div>
        </div>
      )}
    </div>
  );

  /* Checkout */
  const Checkout=()=>{
    const total=sub+ship;
    const SL=(n,l)=>(
      <div onClick={()=>step>n&&setStep(n)} style={{flex:1,textAlign:"center",padding:"10px 0",fontSize:13,fontWeight:step>=n?700:400,color:step>n?C.thatch:step===n?C.gunmetal:C.elephant,borderBottom:`3px solid ${step>=n?C.thatch:C.light}`,cursor:step>n?"pointer":"default",transition:"all 0.2s"}}>
        {step>n?"✓ ":""}{l}
      </div>
    );
    return(
      <div className="pp" style={{maxWidth:860,margin:"0 auto"}}>
        <div style={{marginBottom:22}}>
          <div style={{fontSize:10,color:C.thatch,fontWeight:700,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>Proceso de compra</div>
          <h2 className="st" style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,color:C.gunmetal}}>Checkout</h2>
        </div>
        <div className="checkout-layout">
          <div>
            <div style={{display:"flex",marginBottom:22,background:C.white,borderRadius:12,overflow:"hidden",border:`1px solid ${C.light}`}}>
              {SL(1,"Datos")}{SL(2,"Envío")}{SL(3,"Pago")}
            </div>
            <div style={{background:C.white,borderRadius:16,padding:"22px",border:`1px solid ${C.light}`}}>
              {step===1&&(
                <div>
                  <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:700,color:C.gunmetal,marginBottom:16}}>Datos personales</h3>
                  {["Nombre completo","Correo electrónico","Teléfono"].map(ph=>(
                    <input key={ph} placeholder={ph} style={{display:"block",width:"100%",padding:"11px 14px",border:`1px solid ${C.light}`,borderRadius:10,fontFamily:"'DM Sans',sans-serif",fontSize:14,marginBottom:12,color:C.gunmetal,transition:"all 0.2s"}}/>
                  ))}
                  <button onClick={()=>setStep(2)} className="btn-h" style={{background:C.gunmetal,color:C.mushroom,border:"none",padding:"12px 28px",borderRadius:10,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,transition:"all 0.2s"}}>Continuar →</button>
                </div>
              )}
              {step===2&&(
                <div>
                  <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:700,color:C.gunmetal,marginBottom:16}}>Dirección de envío</h3>
                  {["Calle y número","Ciudad","Código postal","Departamento"].map(ph=>(
                    <input key={ph} placeholder={ph} style={{display:"block",width:"100%",padding:"11px 14px",border:`1px solid ${C.light}`,borderRadius:10,fontFamily:"'DM Sans',sans-serif",fontSize:14,marginBottom:12,color:C.gunmetal,transition:"all 0.2s"}}/>
                  ))}
                  <div style={{background:`${C.thatch}12`,border:`1px solid ${C.thatch}33`,borderRadius:10,padding:14,marginBottom:16}}>
                    <strong style={{fontSize:14,color:C.gunmetal}}>🚚 Envío estimado: 2–4 días hábiles</strong>
                    <div style={{color:C.elephant,fontSize:13,marginTop:4}}>Rastreo en tiempo real incluido</div>
                  </div>
                  <button onClick={()=>setStep(3)} className="btn-h" style={{background:C.gunmetal,color:C.mushroom,border:"none",padding:"12px 28px",borderRadius:10,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,transition:"all 0.2s"}}>Continuar →</button>
                </div>
              )}
              {step===3&&(
                <div>
                  <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:700,color:C.gunmetal,marginBottom:16}}>Método de pago</h3>
                  {[["💳","Tarjeta crédito/débito"],["🏦","Transferencia bancaria"],["📱","Nequi / Daviplata"]].map(([ic,lb],i)=>(
                    <div key={lb} style={{border:`${i===0?2:1}px solid ${i===0?C.thatch:C.light}`,borderRadius:11,padding:"14px 16px",marginBottom:10,cursor:"pointer",fontSize:14,color:C.gunmetal,display:"flex",alignItems:"center",gap:10,background:i===0?`${C.thatch}08`:C.white}}>
                      <span style={{fontSize:20}}>{ic}</span>{lb}
                    </div>
                  ))}
                  <button onClick={()=>{const o={id:`ORD-2026-0${orders.length+1}`,date:"Hoy",status:"Procesando",total,items:cart.map(i=>i.name),tracking:"CT"+Math.random().toString().slice(2,12)+"CO"};setOrders(p=>[o,...p]);setCart([]);setStep(1);navTo("orders");msg("¡Pedido confirmado! 🎉");}} className="btn-h"
                    style={{background:C.thatch,color:C.white,border:"none",padding:"13px 0",borderRadius:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,transition:"all 0.2s",width:"100%",marginTop:10}}>
                    ✓ Confirmar — ${total.toLocaleString()}
                  </button>
                </div>
              )}
            </div>
          </div>
          {/* Mini resumen */}
          <div style={{background:C.white,borderRadius:16,padding:20,border:`1px solid ${C.light}`,alignSelf:"start"}}>
            <h4 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,fontWeight:700,color:C.gunmetal,marginBottom:14}}>Tu pedido</h4>
            {cart.slice(0,4).map(item=>(
              <div key={item.id} style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:13}}>
                <span style={{color:C.elephant}}>{item.name} ×{item.qty}</span>
                <span style={{color:C.gunmetal,fontWeight:600}}>${(price(item)*item.qty).toLocaleString()}</span>
              </div>
            ))}
            {cart.length>4&&<div style={{fontSize:12,color:C.elephant,marginBottom:8}}>+{cart.length-4} más</div>}
            <div style={{borderTop:`1px solid ${C.light}`,paddingTop:12,display:"flex",justifyContent:"space-between"}}>
              <strong style={{color:C.gunmetal}}>Total</strong>
              <strong style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:C.gunmetal}}>${total.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* Orders */
  const Orders=()=>{
    const sc={Procesando:C.thatch,"En camino":C.gunmetal,Entregado:C.elephant};
    return(
      <div className="pp" style={{maxWidth:720,margin:"0 auto"}}>
        <div style={{marginBottom:22}}>
          <div style={{fontSize:10,color:C.thatch,fontWeight:700,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>Historial</div>
          <h2 className="st" style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,color:C.gunmetal}}>Mis pedidos</h2>
        </div>
        {orders.length===0&&<div style={{textAlign:"center",padding:"60px 0",color:C.elephant}}><div style={{fontSize:48,marginBottom:14}}>📦</div><p>Aún no tienes pedidos</p></div>}
        {orders.map(o=>{
          const c=sc[o.status]||C.elephant;
          return(
            <div key={o.id} style={{background:C.white,borderRadius:16,padding:"20px 22px",marginBottom:12,border:`1px solid ${C.light}`,boxShadow:`0 2px 10px ${C.gunmetal}0a`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12,flexWrap:"wrap",gap:8}}>
                <div>
                  <div style={{fontWeight:700,color:C.gunmetal,fontSize:15,fontFamily:"'Cormorant Garamond',serif"}}>{o.id}</div>
                  <div style={{color:C.elephant,fontSize:12,marginTop:2}}>📅 {o.date}</div>
                </div>
                <span style={{background:`${c}18`,color:c,border:`1px solid ${c}44`,padding:"4px 12px",borderRadius:20,fontSize:12,fontWeight:700}}>{o.status}</span>
              </div>
              <div style={{fontSize:13,color:C.elephant,marginBottom:12}}>{o.items.join(" · ")}</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:`1px solid ${C.light}`,paddingTop:12,flexWrap:"wrap",gap:8}}>
                <div>
                  <div style={{fontSize:11,color:C.elephant}}>Rastreo</div>
                  <div style={{fontSize:13,color:C.thatch,fontWeight:600,marginTop:1}}>{o.tracking}</div>
                </div>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:700,color:C.gunmetal}}>${o.total.toLocaleString()}</div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  /* Wishlist */
  const Wishlist=()=>(
    <div className="pp" style={{maxWidth:1200,margin:"0 auto"}}>
      <div style={{marginBottom:22}}>
        <div style={{fontSize:10,color:C.thatch,fontWeight:700,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>Tu lista</div>
        <h2 className="st" style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,color:C.gunmetal}}>Favoritos</h2>
      </div>
      {wish.length===0?(
        <div style={{textAlign:"center",padding:"60px 0"}}>
          <div style={{fontSize:48,marginBottom:16,color:C.thatch}}>♡</div>
          <p style={{color:C.elephant,fontSize:16,marginBottom:22}}>Aún no tienes favoritos</p>
          <button onClick={()=>navTo("shop")} className="btn-h" style={{background:C.gunmetal,color:C.mushroom,border:"none",padding:"12px 28px",borderRadius:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,transition:"all 0.2s"}}>Explorar tienda</button>
        </div>
      ):(
        <div className="prod-grid">{wish.map(p=><ProductCard key={p.id} product={p} onView={setSel} onAdd={addCart} onWish={togW} wished={true} mob={mob}/>)}</div>
      )}
    </div>
  );

  /* Modal */
  const Modal=({product})=>{
    const pr=revs[product.id]||[];
    const p=price(product);
    const rel=products.filter(r=>r.category===product.category&&r.id!==product.id).slice(0,3);
    return(
      <div style={{position:"fixed",inset:0,background:`${C.dark}bb`,zIndex:500,display:"flex",alignItems:mob?"flex-end":"center",justifyContent:"center",padding:mob?0:20,backdropFilter:"blur(4px)",animation:"fadeIn 0.2s ease"}} onClick={()=>setSel(null)}>
        <div style={{background:C.white,borderRadius:mob?"22px 22px 0 0":22,maxWidth:620,width:"100%",maxHeight:mob?"92vh":"88vh",overflowY:"auto",animation:"fadeUp 0.3s ease"}} onClick={e=>e.stopPropagation()}>
          {/* Header swatch */}
          <div style={{height:128,background:`linear-gradient(135deg,${product.color}44,${product.color}aa)`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",borderRadius:mob?"22px 22px 0 0":"22px 22px 0 0"}}>
            {mob&&<div style={{position:"absolute",top:8,left:"50%",transform:"translateX(-50%)",width:36,height:4,background:`${C.elephant}55`,borderRadius:2}}/>}
            <div style={{width:54,height:54,borderRadius:"50%",background:product.color,boxShadow:`0 10px 28px ${product.color}88`}}/>
            <button onClick={()=>setSel(null)} style={{position:"absolute",top:12,right:12,background:`${C.white}ee`,border:"none",width:32,height:32,borderRadius:"50%",cursor:"pointer",fontSize:15,color:C.gunmetal,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          </div>
          <div style={{padding:"20px 24px 28px"}}>
            <div style={{fontSize:9,color:C.thatch,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,marginBottom:5}}>{product.category}</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:mob?22:26,fontWeight:700,color:C.gunmetal,marginBottom:8}}>{product.name}</h2>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              <Stars rating={product.rating} size={14}/><span style={{color:C.elephant,fontSize:13}}>{product.rating} ({product.reviews} reseñas)</span>
            </div>
            <p style={{color:C.elephant,fontSize:14,lineHeight:1.7,marginBottom:14}}>{product.description}</p>
            <div style={{display:"flex",alignItems:"baseline",gap:10,marginBottom:6}}>
              <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:26,fontWeight:700,color:C.gunmetal}}>${p.toLocaleString()}</span>
              {product.discount>0&&<><span style={{color:C.elephant,textDecoration:"line-through",fontSize:14}}>${product.price.toLocaleString()}</span><span style={{background:`${C.thatch}22`,color:C.thatch,fontSize:11,fontWeight:700,padding:"2px 7px",borderRadius:5,border:`1px solid ${C.thatch}44`}}>-{product.discount}%</span></>}
            </div>
            <div style={{fontSize:13,color:product.stock<=3?C.thatch:C.elephant,fontWeight:600,marginBottom:20}}>
              {product.stock<=3?`⚠️ ¡Solo quedan ${product.stock}!`:`✓ ${product.stock} disponibles`}
            </div>
            <div className="mrow" style={{display:"flex",gap:12,marginBottom:24}}>
              <button className="btn-h" onClick={()=>{addCart(product);setSel(null);}} style={{flex:1,background:C.gunmetal,color:C.mushroom,border:"none",padding:"13px 0",borderRadius:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,transition:"all 0.2s"}}>Agregar al carrito</button>
              <button onClick={()=>togW(product)} style={{background:wish.some(w=>w.id===product.id)?C.thatch:"transparent",color:wish.some(w=>w.id===product.id)?C.white:C.thatch,border:`2px solid ${C.thatch}`,width:48,borderRadius:12,cursor:"pointer",fontSize:18,flexShrink:0,transition:"all 0.2s"}}>
                {wish.some(w=>w.id===product.id)?"♥":"♡"}
              </button>
            </div>
            {/* Relacionados */}
            {rel.length>0&&(
              <div style={{marginBottom:24}}>
                <h4 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17,fontWeight:700,color:C.gunmetal,marginBottom:12}}>También te puede interesar</h4>
                <div className="rel-grid">
                  {rel.map(r=>(
                    <div key={r.id} onClick={()=>setSel(r)} style={{background:C.offwhite,borderRadius:11,padding:"10px 8px",cursor:"pointer",border:`1px solid ${C.light}`,textAlign:"center"}}>
                      <div style={{width:28,height:28,borderRadius:"50%",background:r.color,margin:"0 auto 7px"}}/>
                      <div style={{fontSize:11,color:C.gunmetal,fontWeight:600,lineHeight:1.3}}>{r.name}</div>
                      <div style={{fontSize:12,color:C.thatch,fontWeight:700,marginTop:3}}>${price(r).toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {/* Reseñas */}
            <div style={{borderTop:`1px solid ${C.light}`,paddingTop:20}}>
              <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:19,fontWeight:700,color:C.gunmetal,marginBottom:14}}>Reseñas</h3>
              {pr.length===0&&<p style={{color:C.elephant,fontSize:14,marginBottom:14}}>Sé la primera en dejar una reseña.</p>}
              {pr.map((r,i)=>(
                <div key={i} style={{marginBottom:12,padding:"12px 14px",background:C.offwhite,borderRadius:12,border:`1px solid ${C.light}`}}>
                  <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:5}}>
                    <div style={{width:30,height:30,borderRadius:"50%",background:C.thatch,display:"flex",alignItems:"center",justifyContent:"center",color:C.white,fontWeight:700,fontSize:12,flexShrink:0}}>{r.user[0]}</div>
                    <div>
                      <div style={{fontWeight:600,fontSize:13,color:C.gunmetal}}>{r.user}</div>
                      <div style={{display:"flex",alignItems:"center",gap:5}}><Stars rating={r.rating} size={11}/><span style={{fontSize:11,color:C.elephant}}>{r.date}</span></div>
                    </div>
                  </div>
                  <p style={{color:C.elephant,fontSize:13,margin:0,lineHeight:1.65}}>{r.comment}</p>
                </div>
              ))}
              <div style={{marginTop:16}}>
                <h4 style={{fontSize:14,fontWeight:600,color:C.gunmetal,marginBottom:10}}>Deja tu reseña</h4>
                <div style={{display:"flex",gap:4,marginBottom:10}}><Stars rating={rvf.rating} size={24} interactive onRate={r=>setRvf(f=>({...f,rating:r}))}/></div>
                <textarea value={rvf.comment} onChange={e=>setRvf(f=>({...f,comment:e.target.value}))} placeholder="¿Cómo fue tu experiencia?" style={{width:"100%",padding:"10px 12px",border:`1px solid ${C.light}`,borderRadius:10,fontFamily:"'DM Sans',sans-serif",fontSize:14,boxSizing:"border-box",marginBottom:10,minHeight:78,resize:"vertical",color:C.gunmetal,transition:"all 0.2s"}}/>
                <button className="btn-h" onClick={()=>{if(!rvf.comment.trim())return;setRevs(p=>({...p,[product.id]:[...(p[product.id]||[]),{user:"Tú",rating:rvf.rating,comment:rvf.comment,date:"Hoy"}]}));setRvf({rating:5,comment:""});msg("¡Reseña publicada!");}}
                  style={{background:C.thatch,color:C.white,border:"none",padding:"11px 22px",borderRadius:10,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,transition:"all 0.2s"}}>
                  Publicar reseña
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return(
    <div style={{fontFamily:"'DM Sans',sans-serif",background:C.offwhite,minHeight:"100vh"}}>
      <style>{G}</style>
      <Header/>
      <main>
        {view==="home"     &&<Home/>}
        {view==="shop"     &&<Shop/>}
        {view==="cart"     &&<Cart/>}
        {view==="checkout" &&<Checkout/>}
        {view==="orders"   &&<Orders/>}
        {view==="wishlist" &&<Wishlist/>}
      </main>
      {sel&&<Modal product={sel}/>}
      {toast&&<Toast message={toast} onClose={()=>setToast(null)}/>}

      {/* WhatsApp flotante */}
      <a href="https://wa.me/573001234567" target="_blank" rel="noreferrer"
        style={{position:"fixed",bottom:mob?82:24,left:20,background:C.thatch,color:C.white,width:48,height:48,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,textDecoration:"none",boxShadow:`0 6px 20px ${C.thatch}66`,zIndex:300}}>💬</a>

      {/* Nav móvil inferior */}
      <div className="mob-show" style={{position:"fixed",bottom:0,left:0,right:0,background:C.gunmetal,borderTop:`1px solid ${C.elephant}33`,padding:"6px 0 max(10px,env(safe-area-inset-bottom))",zIndex:190,display:"none",justifyContent:"space-around",alignItems:"center"}}>
        {[["home","🏠","Inicio"],["shop","🛍","Tienda"],["cart","🛒","Carrito"],["orders","📦","Pedidos"],["wishlist","❤️","Favoritos"]].map(([v,ic,l])=>(
          <button key={v} onClick={()=>navTo(v)} style={{background:"none",border:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:2,cursor:"pointer",padding:"5px 8px",position:"relative"}}>
            <span style={{fontSize:20}}>{ic}</span>
            <span style={{fontSize:9,color:view===v?C.thatch:C.elephant,fontFamily:"'DM Sans',sans-serif",fontWeight:view===v?700:400}}>{l}</span>
            {v==="cart"&&cQty>0&&<span style={{position:"absolute",top:1,right:6,background:C.thatch,color:C.white,borderRadius:"50%",width:15,height:15,fontSize:9,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>{cQty}</span>}
          </button>
        ))}
      </div>
      {mob&&<div style={{height:68}}/>}
    </div>
  );
}
