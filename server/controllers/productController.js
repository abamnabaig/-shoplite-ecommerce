const P=require('../models/productModel');
const sorts={price:'price ASC','-price':'price DESC',rating:'rating ASC','-rating':'rating DESC',createdAt:'created_at ASC','-createdAt':'created_at DESC'};

exports.list=async(req,res,next)=>{
  try{
    const q=req.query;
    const page=Math.max(1,parseInt(q.page)||1);
    const limit=Math.min(50,Math.max(1,parseInt(q.limit)||10));
    const v=[],c=[];

    if(q.search){v.push('%'+q.search+'%');c.push(`title ILIKE $${v.length}`)}
    if(q.category){v.push(q.category);c.push(`category=$${v.length}`)}
    if(q.minPrice){v.push(Number(q.minPrice));c.push(`price >= $${v.length}`)}
    if(q.maxPrice){v.push(Number(q.maxPrice));c.push(`price <= $${v.length}`)}

    const where=c.length?'WHERE '+c.join(' AND '):'';
    const sort=Object.hasOwn(sorts,q.sort)?sorts[q.sort]:sorts['-createdAt'];
    const x=await P.list(where,v,sort,limit,(page-1)*limit);

    res.json({success:true,data:x.rows,pagination:{page,limit,total:x.total,totalPages:Math.ceil(x.total/limit)}});
  }catch(e){next(e)}
};

exports.id=(req,res,next)=>{let n=Number(req.params.id);if(!Number.isInteger(n)||n<=0)return res.status(400).json({success:false,message:'ID must be a positive integer',errors:[{field:'id',message:'Must be positive integer'}]});req.pid=n;next()};
exports.one=async(req,res,next)=>{try{let p=await P.one(req.pid);if(!p)return res.status(404).json({success:false,message:'Product not found',errors:[]});res.json({success:true,data:p})}catch(e){next(e)}};
exports.create=async(req,res,next)=>{try{res.status(201).json({success:true,data:await P.create(req.body)})}catch(e){next(e)}};
exports.update=async(req,res,next)=>{try{let p=await P.update(req.pid,req.body);if(!p)return res.status(404).json({success:false,message:'Product not found',errors:[]});res.json({success:true,data:p})}catch(e){next(e)}};
exports.remove=async(req,res,next)=>{try{let x=await P.remove(req.pid);if(!x.rowCount)return res.status(404).json({success:false,message:'Product not found',errors:[]});res.status(204).end()}catch(e){next(e)}};
exports.categories=async(req,res,next)=>{try{res.json({success:true,data:await P.categories()})}catch(e){next(e)}};