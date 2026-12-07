const { buildUnionVertices, createIntersectionMirror } = require('./union-intersections');
const { poly_bridge } = require('./bridging');
const { traceUnionOutline } = require('./union-tracing');

function poly_union(poly0,poly1,self_isect=false){
  const { verts0, verts1, has_isect } = buildUnionVertices(poly0, poly1, self_isect);


  if (!has_isect){
    if (!self_isect){
      return poly_bridge(poly0,poly1);
    }else{
      return poly_union(poly_bridge(poly0,poly1),[],true);
    }
  }


  const isect_mir = createIntersectionMirror(verts0, verts1);

  return traceUnionOutline(poly0, poly1, verts0, verts1, isect_mir);
}

module.exports = { poly_union };
