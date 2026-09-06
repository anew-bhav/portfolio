import{L as e,y as t,yt as n}from"./modules/shiki-CyXfYLBM.js";import{rt as r,vt as i}from"./index-B0PnvVT7.js";var a={class:`status-enum`},o=i({__name:`StatusEnum`,props:{stage:{type:Number,required:!0}},setup(i){let{$slidev:o,$nav:s,$clicksContext:c,$clicks:l,$page:u,$renderContext:d,$frontmatter:f}=r(),p={1:`enum status: %i[pending shipped]`,2:`enum status: %i[pending charged reserved shipped]`,3:`enum status: %i[pending charged reserved
                awaiting_warehouse shipped]`,4:`enum status: %i[pending charging charged charge_failed
                charge_retrying reserved reservation_failed
                awaiting_warehouse warehouse_timed_out
                shipping shipped cancelling cancelled
                refund_pending refunded stuck]`};return(r,o)=>(e(),t(`pre`,a,n(p[i.stage]),1))}},[[`__scopeId`,`data-v-b54226c5`]]);export{o as t};