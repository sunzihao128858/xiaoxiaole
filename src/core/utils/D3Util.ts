import Vector3 =  Laya.Vector3;
/**
 * 3D工具类，各种3D帮助函数方便计算
 */
export class D3Util 
{

    // Determine whether a ray intersect with a triangle
    // Parameters
    // orig: origin of the ray
    // dir: direction of the ray
    // v0, v1, v2: vertices of triangle
    // t(out): weight of the intersection for the ray
    // u(out), v(out): barycentric coordinate of intersection
    public static intersectTriangle(orig:Vector3, dir:Vector3, v0:Vector3, v1:Vector3, v2:Vector3, out:D3UtilIntersectTriangleOut):boolean{
        // E1
        let E1:Vector3 = new Vector3();
        Laya.Vector3.subtract(v1, v0, E1);
        // E2
        let E2:Vector3 = new Vector3();
        Laya.Vector3.subtract(v2, v0, E2);

        // P
        let P:Vector3 = new Vector3();
        Vector3.cross(dir, E2, P);

        // determinant
        let det:number = Vector3.dot(E1, P);

        // keep det > 0, modify T accordingly
        let T:Vector3 = new Vector3();
        if( det >0 )
        {
            Vector3.subtract(orig, v0, T);
        }
        else
        {
            Vector3.subtract(v0, orig, T);
            det = -det;
        }

        // If determinant is near zero, ray lies in plane of triangle
        if( det < 0.0001)
            return false;

        // Calculate u and make sure u <= 1
        out.u = Vector3.dot(T, P);
        
        if( out.u < 0.0 || out.u > det )
            return false;

        // Q
        let Q:Vector3 = new Vector3();
        Vector3.cross(T, E1, Q);

        // Calculate v and make sure u + v <= 1
        out.v = Vector3.dot(dir, Q);
        if(out.v < 0.0 || out.u + out.v > det )
            return false;

        // Calculate t, scale parameters, ray intersects triangle
        out.t = Vector3.dot(E2, Q);

        let fInvDet = 1.0 / det;
        out.t *= fInvDet;
        out.u *= fInvDet;
        out.v *= fInvDet;

        return true;
    }

    //模型射线检测,逐三角形射线检测,非常消耗性能!!!
    public static check(ray:Laya.Ray, mesh:Laya.Mesh){
        console.log("检测")
        let vertices:Float32Array = new Float32Array(mesh.getVertices());
        let indices:Uint16Array = new Uint16Array(mesh.getIndices());
        let declaration:Laya.VertexDeclaration = mesh.getVertexDeclaration();
        let offset = 0;
        for(let i = 0; i < declaration.vertexElementCount; i++){
            let ve:Laya.VertexElement = declaration.getVertexElementByIndex(i);
            if(ve.elementUsage == Laya.VertexMesh.MESH_POSITION0){
                offset = ve.offset / 4;
            }
        }
        let vs = declaration.vertexStride / 4;
        let out:D3UtilIntersectTriangleOut = new D3UtilIntersectTriangleOut();
        let p0 = new Vector3();
        let p1 = new Vector3();
        let p2 = new Vector3();
        for(let i = 0; i < indices.length; i+=3){
            p0.setValue(vertices[indices[i] * vs + offset]      //x
                , vertices[indices[i] * vs + offset + 1]        //y
                , vertices[indices[i] * vs + offset + 2]);      //z
            p1.setValue(vertices[indices[i + 1] *  vs + offset] //x
                , vertices[indices[i + 1] * vs + offset + 1]    //y
                , vertices[indices[i + 1] * vs + offset + 2]);  //z
            p2.setValue(vertices[indices[i + 2] * vs + offset]  //x
                , vertices[indices[i + 2] * vs + offset + 1]    //y
                , vertices[indices[i + 2] * vs + offset + 2]);  //z
            if(this.intersectTriangle(ray.origin, ray.direction, p0, p1, p2, out)){
                console.log(JSON.stringify(p0), JSON.stringify(p1),JSON.stringify(p2))
            }
        }
    }

    //判断点是否在三角形上
    public static pointInsideTriangle(p0:Vector3, p1:Vector3, p2:Vector3, point:Vector3):Boolean
    {
        if (isNaN(point.x)){
            return false;
        }
        
        let A0:Vector3 = new Vector3();
        Vector3.subtract(point, p0, A0);
        let B0:Vector3 = new Vector3();
        Vector3.subtract(p1, p0, B0);
        let cross0:Vector3 = new Vector3();
        Vector3.cross(A0, B0, cross0); 
        
        let A1:Vector3 = new Vector3();
        Vector3.subtract(point, p1, A1);
        let B1:Vector3 = new Vector3();
        Vector3.subtract(p2, p1, B1);
        let cross1:Vector3 = new Vector3();
        Vector3.cross(A1, B1, cross0);
        
        let A2:Vector3 = new Vector3();
        Vector3.subtract(point, p2, A2);
        let B2:Vector3 = new Vector3();
        Vector3.subtract(p0, p2, B2);
        let cross2:Vector3 = new Vector3();
        Vector3.cross(A2, B2, cross2);
        
        if (D3Util.compareSigns(cross0, cross1) && D3Util.compareSigns(cross0, cross2))
            return true; 
        else
            return false; 
    }

    //重心法p
    public static pointinTriangle(A:Vector3, B:Vector3, C:Vector3, P:Vector3)
    {
        let v0:Vector3 = new Vector3();
        let v1:Vector3 = new Vector3();
        let v2:Vector3 = new Vector3();
        Vector3.subtract(C, A, v0);
        Vector3.subtract(B, A, v1);
        Vector3.subtract(P, A, v2);

        let dot00:number = Vector3.dot(v0, v0) ;
        let dot01:number = Vector3.dot(v0, v1) ;
        let dot02:number = Vector3.dot(v0, v2) ;
        let dot11:number = Vector3.dot(v1, v1) ;
        let dot12:number = Vector3.dot(v1, v2) ;

        let inverDeno:number = 1 / (dot00 * dot11 - dot01 * dot01) ;

        let u:number = (dot11 * dot02 - dot01 * dot12) * inverDeno ;
        if (u < 0 || u > 1) // if u out of range, return directly
        {
            return false ;
        }

        let v:number = (dot00 * dot12 - dot01 * dot02) * inverDeno ;
        if (v < 0 || v > 1) // if v out of range, return directly
        {
            return false ;
        }

        return u + v <= 1 ;
    }

    private static compareSigns(first:Vector3, second:Vector3):boolean
    {
        if (Vector3.dot(first, second) > 0) 
            return true; 
        else 
            return false; 
    }

    //射线和平面交点
    public static rayPlaneIntersection(ray:Laya.Ray, P0, N, out) {
        let a = ( Laya.Vector3.dot(N, P0) -  Laya.Vector3.dot(N, ray.origin)) /  Laya.Vector3.dot(N, ray.direction);
        out.setValue(ray.origin.x + a * ray.direction.x, ray.origin.y + a * ray.direction.y, ray.origin.z + a * ray.direction.z);
    }
}

/**
 * intersectTriangle方法的返回值
 */
export class D3UtilIntersectTriangleOut{
    t:number = 0;
    u:number = 0;
    v:number = 0;
}