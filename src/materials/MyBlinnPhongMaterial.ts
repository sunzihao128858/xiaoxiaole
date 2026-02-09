
export class MyBlinnPhongMaterial extends Laya.BlinnPhongMaterial{
    public static __init__(){
        var attributeMap: any = {
            'a_Position':Laya.VertexMesh.MESH_POSITION0,
            'a_Color': Laya.VertexMesh.MESH_COLOR0,
            'a_Normal': Laya.VertexMesh.MESH_NORMAL0,
            'a_Texcoord0': Laya.VertexMesh.MESH_TEXTURECOORDINATE0,
            'a_Texcoord1': Laya.VertexMesh.MESH_TEXTURECOORDINATE1,
            'a_BoneWeights': Laya.VertexMesh.MESH_BLENDWEIGHT0,
            'a_BoneIndices': Laya.VertexMesh.MESH_BLENDINDICES0,
            'a_Tangent0': Laya.VertexMesh.MESH_TANGENT0,
            'a_MvpMatrix': Laya.VertexMesh.MESH_MVPMATRIX_ROW0,
            'a_WorldMat': Laya.VertexMesh.MESH_WORLDMATRIX_ROW0
        };
        var uniformMap: any = {
            'u_Bones': Laya.Shader3D.PERIOD_CUSTOM,
            'u_DiffuseTexture': Laya.Shader3D.PERIOD_MATERIAL,
            'u_SpecularTexture': Laya.Shader3D.PERIOD_MATERIAL,
            'u_NormalTexture': Laya.Shader3D.PERIOD_MATERIAL,
            'u_AlphaTestValue': Laya.Shader3D.PERIOD_MATERIAL,
            'u_DiffuseColor': Laya.Shader3D.PERIOD_MATERIAL,
            'u_MaterialSpecular': Laya.Shader3D.PERIOD_MATERIAL,
            'u_Shininess': Laya.Shader3D.PERIOD_MATERIAL,
            'u_TilingOffset': Laya.Shader3D.PERIOD_MATERIAL,

            'u_WorldMat': Laya.Shader3D.PERIOD_SPRITE,
            'u_MvpMatrix': Laya.Shader3D.PERIOD_SPRITE,
            'u_LightmapScaleOffset': Laya.Shader3D.PERIOD_SPRITE,
            'u_LightMap': Laya.Shader3D.PERIOD_SPRITE,
            'u_LightMapDirection': Laya.Shader3D.PERIOD_SPRITE,

            'u_SimpleAnimatorTexture':Laya.Shader3D.PERIOD_SPRITE,
            'u_SimpleAnimatorParams':Laya.Shader3D.PERIOD_SPRITE,
            'u_SimpleAnimatorTextureSize':Laya.Shader3D.PERIOD_SPRITE,

            'u_CameraPos': Laya.Shader3D.PERIOD_CAMERA,
            'u_Viewport': Laya.Shader3D.PERIOD_CAMERA,
            'u_ProjectionParams': Laya.Shader3D.PERIOD_CAMERA,
            'u_View': Laya.Shader3D.PERIOD_CAMERA,
            'u_ViewProjection': Laya.Shader3D.PERIOD_CAMERA,

            'u_ReflectTexture': Laya.Shader3D.PERIOD_SCENE,
            'u_FogStart': Laya.Shader3D.PERIOD_SCENE,
            'u_FogRange': Laya.Shader3D.PERIOD_SCENE,
            'u_FogColor': Laya.Shader3D.PERIOD_SCENE,
            'u_DirationLightCount': Laya.Shader3D.PERIOD_SCENE,
            'u_LightBuffer': Laya.Shader3D.PERIOD_SCENE,
            'u_LightClusterBuffer': Laya.Shader3D.PERIOD_SCENE,
            'u_AmbientColor': Laya.Shader3D.PERIOD_SCENE,
            'u_ShadowBias': Laya.Shader3D.PERIOD_SCENE,
            'u_ShadowLightDirection': Laya.Shader3D.PERIOD_SCENE,
            'u_ShadowMap': Laya.Shader3D.PERIOD_SCENE,
            'u_ShadowParams': Laya.Shader3D.PERIOD_SCENE,
            'u_ShadowSplitSpheres': Laya.Shader3D.PERIOD_SCENE,
            'u_ShadowMatrices': Laya.Shader3D.PERIOD_SCENE,
            'u_ShadowMapSize': Laya.Shader3D.PERIOD_SCENE,
            'u_SpotShadowMap':Laya.Shader3D.PERIOD_SCENE,
            'u_SpotViewProjectMatrix':Laya.Shader3D.PERIOD_SCENE,
            'u_ShadowLightPosition':Laya.Shader3D.PERIOD_SCENE,

            //GI
            'u_AmbientSHAr': Laya.Shader3D.PERIOD_SCENE,
            'u_AmbientSHAg': Laya.Shader3D.PERIOD_SCENE,
            'u_AmbientSHAb': Laya.Shader3D.PERIOD_SCENE,
            'u_AmbientSHBr': Laya.Shader3D.PERIOD_SCENE,
            'u_AmbientSHBg': Laya.Shader3D.PERIOD_SCENE,
            'u_AmbientSHBb': Laya.Shader3D.PERIOD_SCENE,
            'u_AmbientSHC': Laya.Shader3D.PERIOD_SCENE,
            

            //legacy lighting
            'u_DirectionLight.color': Laya.Shader3D.PERIOD_SCENE,
            'u_DirectionLight.direction': Laya.Shader3D.PERIOD_SCENE,
            'u_PointLight.position': Laya.Shader3D.PERIOD_SCENE,
            'u_PointLight.range': Laya.Shader3D.PERIOD_SCENE,
            'u_PointLight.color': Laya.Shader3D.PERIOD_SCENE,
            'u_SpotLight.position': Laya.Shader3D.PERIOD_SCENE,
            'u_SpotLight.direction': Laya.Shader3D.PERIOD_SCENE,
            'u_SpotLight.range': Laya.Shader3D.PERIOD_SCENE,
            'u_SpotLight.spot': Laya.Shader3D.PERIOD_SCENE,
            'u_SpotLight.color': Laya.Shader3D.PERIOD_SCENE
        };
        var stateMap: any = {
            's_Cull': Laya.Shader3D.RENDER_STATE_CULL,
            's_Blend': Laya.Shader3D.RENDER_STATE_BLEND,
            's_BlendSrc': Laya.Shader3D.RENDER_STATE_BLEND_SRC,
            's_BlendDst': Laya.Shader3D.RENDER_STATE_BLEND_DST,
            's_DepthTest': Laya.Shader3D.RENDER_STATE_DEPTH_TEST,
            's_DepthWrite': Laya.Shader3D.RENDER_STATE_DEPTH_WRITE
        }

        const MeshBlinnPhongVS = `
        #if defined(GL_FRAGMENT_PRECISION_HIGH)// 原来的写法会被我们自己的解析流程处理，而我们的解析是不认内置宏的，导致被删掉，所以改成 if defined 了
            precision highp float;
            precision highp int;
        #else
            precision mediump float;
            precision mediump int;
        #endif
        #include "Lighting.glsl";
        #include "Shadow.glsl";

        attribute vec4 a_Position;

        #ifdef GPU_INSTANCE
            attribute mat4 a_MvpMatrix;
        #else
            uniform mat4 u_MvpMatrix;
        #endif

        #if defined(DIFFUSEMAP)||((defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT))&&(defined(SPECULARMAP)||defined(NORMALMAP)))||(defined(LIGHTMAP)&&defined(UV))
            attribute vec2 a_Texcoord0;
            varying vec2 v_Texcoord0;
        #endif

        #if defined(LIGHTMAP)&&defined(UV1)
            attribute vec2 a_Texcoord1;
        #endif

        #ifdef LIGHTMAP
            uniform vec4 u_LightmapScaleOffset;
            varying vec2 v_LightMapUV;
        #endif

        #ifdef COLOR
            attribute vec4 a_Color;
            varying vec4 v_Color;
        #endif

        #ifdef BONE
            const int c_MaxBoneCount = 24;
            attribute vec4 a_BoneIndices;
            attribute vec4 a_BoneWeights;
            uniform mat4 u_Bones[c_MaxBoneCount];
        #endif

        attribute vec3 a_Normal;
        varying vec3 v_Normal; 

        #if defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT)
            uniform vec3 u_CameraPos;
            varying vec3 v_ViewDir; 
        #endif

        #if defined(NORMALMAP)
            attribute vec4 a_Tangent0;
            varying vec3 v_Tangent;
            varying vec3 v_Binormal;
        #endif

        #ifdef GPU_INSTANCE
            attribute mat4 a_WorldMat;
        #else
            uniform mat4 u_WorldMat;
        #endif

        #if defined(POINTLIGHT)||defined(SPOTLIGHT)||(defined(CALCULATE_SHADOWS)&&defined(SHADOW_CASCADE))||defined(CALCULATE_SPOTSHADOWS)
            varying vec3 v_PositionWorld;
        #endif

        #if defined(CALCULATE_SHADOWS)&&!defined(SHADOW_CASCADE)
            varying vec4 v_ShadowCoord;
        #endif

        #if defined(CALCULATE_SPOTSHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
            varying vec4 v_SpotShadowCoord;
        #endif

        #ifdef TILINGOFFSET
            uniform vec4 u_TilingOffset;
        #endif

        #ifdef SIMPLEBONE
            #ifdef GPU_INSTANCE
                attribute vec4 a_SimpleTextureParams;
            #else
                uniform vec4 u_SimpleAnimatorParams;
            #endif
            uniform sampler2D u_SimpleAnimatorTexture;

            uniform float u_SimpleAnimatorTextureSize; 
        #endif


        #ifdef SIMPLEBONE
        mat4 loadMatFromTexture(float FramePos,int boneIndices,float offset)
        {
            vec2 uv;
            float PixelPos = FramePos+float(boneIndices)*4.0;
            float halfOffset = offset * 0.5;
            float uvoffset = PixelPos/u_SimpleAnimatorTextureSize;
            uv.y = floor(uvoffset)*offset+halfOffset;
            uv.x = mod(float(PixelPos),u_SimpleAnimatorTextureSize)*offset+halfOffset;
            vec4 mat0row = texture2D(u_SimpleAnimatorTexture,uv);
            uv.x+=offset;
            vec4 mat1row = texture2D(u_SimpleAnimatorTexture,uv);
            uv.x+=offset;
            vec4 mat2row = texture2D(u_SimpleAnimatorTexture,uv);
            uv.x+=offset;
            vec4 mat3row = texture2D(u_SimpleAnimatorTexture,uv);
            mat4 m =mat4(mat0row.x,mat0row.y,mat0row.z,mat0row.w,
                    mat1row.x,mat1row.y,mat1row.z,mat1row.w,
                    mat2row.x,mat2row.y,mat2row.z,mat2row.w,
                    mat3row.x,mat3row.y,mat3row.z,mat3row.w);
            return m;
        }
        #endif

        void main()
        {
            vec4 position;
            #ifdef BONE
                mat4 skinTransform;
                #ifdef SIMPLEBONE
                    float currentPixelPos;
                    #ifdef GPU_INSTANCE
                        currentPixelPos = a_SimpleTextureParams.x+a_SimpleTextureParams.y;
                    #else
                        currentPixelPos = u_SimpleAnimatorParams.x+u_SimpleAnimatorParams.y;
                    #endif
                    float offset = 1.0/u_SimpleAnimatorTextureSize;
                    skinTransform =  loadMatFromTexture(currentPixelPos,int(a_BoneIndices.x),offset) * a_BoneWeights.x;
                    skinTransform += loadMatFromTexture(currentPixelPos,int(a_BoneIndices.y),offset) * a_BoneWeights.y;
                    skinTransform += loadMatFromTexture(currentPixelPos,int(a_BoneIndices.z),offset) * a_BoneWeights.z;
                    skinTransform += loadMatFromTexture(currentPixelPos,int(a_BoneIndices.w),offset) * a_BoneWeights.w;
                #else
                    skinTransform =  u_Bones[int(a_BoneIndices.x)] * a_BoneWeights.x;
                    skinTransform += u_Bones[int(a_BoneIndices.y)] * a_BoneWeights.y;
                    skinTransform += u_Bones[int(a_BoneIndices.z)] * a_BoneWeights.z;
                    skinTransform += u_Bones[int(a_BoneIndices.w)] * a_BoneWeights.w;
                #endif
                position=skinTransform*a_Position;
            #else
                position=a_Position;
            #endif

            #ifdef GPU_INSTANCE
                gl_Position = a_MvpMatrix * position;
            #else
                gl_Position = u_MvpMatrix * position;
            #endif
            
            mat4 worldMat;
            #ifdef GPU_INSTANCE
                worldMat = a_WorldMat;
            #else
                worldMat = u_WorldMat;
            #endif

            mat3 worldInvMat;
            #ifdef BONE
                worldInvMat=INVERSE_MAT(mat3(worldMat*skinTransform));
            #else
                worldInvMat=INVERSE_MAT(mat3(worldMat));
            #endif  
            v_Normal=normalize(a_Normal*worldInvMat);
            #if defined(NORMALMAP)
                v_Tangent=normalize(a_Tangent0.xyz*worldInvMat);
                v_Binormal=cross(v_Normal,v_Tangent)*a_Tangent0.w;
            #endif

            #if defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT)||(defined(CALCULATE_SHADOWS)&&defined(SHADOW_CASCADE))||defined(CALCULATE_SPOTSHADOWS)
                vec3 positionWS=(worldMat*position).xyz;
                #if defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT)
                    v_ViewDir = u_CameraPos-positionWS;
                #endif
                #if defined(POINTLIGHT)||defined(SPOTLIGHT)||(defined(CALCULATE_SHADOWS)&&defined(SHADOW_CASCADE))||defined(CALCULATE_SPOTSHADOWS)
                    v_PositionWorld = positionWS;
                #endif
            #endif

            #if defined(DIFFUSEMAP)||((defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT))&&(defined(SPECULARMAP)||defined(NORMALMAP)))
                #ifdef TILINGOFFSET
                    v_Texcoord0=TransformUV(a_Texcoord0,u_TilingOffset);
                #else
                    v_Texcoord0=a_Texcoord0;
                #endif
            #endif

            #ifdef LIGHTMAP
                #ifdef UV1
                    v_LightMapUV=vec2(a_Texcoord1.x,1.0-a_Texcoord1.y)*u_LightmapScaleOffset.xy+u_LightmapScaleOffset.zw;
                #else
                    v_LightMapUV=vec2(a_Texcoord0.x,1.0-a_Texcoord0.y)*u_LightmapScaleOffset.xy+u_LightmapScaleOffset.zw;
                #endif 
                v_LightMapUV.y=1.0-v_LightMapUV.y;
            #endif

            #if defined(COLOR)&&defined(ENABLEVERTEXCOLOR)
                v_Color=a_Color;
            #endif

            #if defined(CALCULATE_SHADOWS)&&!defined(SHADOW_CASCADE)
                v_ShadowCoord =getShadowCoord(vec4(positionWS,1.0));
            #endif

            #if defined(CALCULATE_SPOTSHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
                v_SpotShadowCoord = u_SpotViewProjectMatrix*vec4(positionWS,1.0);
            #endif

            gl_Position=remapGLPositionZ(gl_Position);
        }
        `;

        const MeshBlinnPhongPS = `
        #if defined(GL_FRAGMENT_PRECISION_HIGH)// 原来的写法会被我们自己的解析流程处理，而我们的解析是不认内置宏的，导致被删掉，所以改成 if defined 了
        precision highp float;
        precision highp int;
        #else
            precision mediump float;
            precision mediump int;
        #endif
        
        #include "Lighting.glsl";
        #include "Shadow.glsl"
        
        uniform vec4 u_DiffuseColor;
        
        #if defined(COLOR)&&defined(ENABLEVERTEXCOLOR)
            varying vec4 v_Color;
        #endif
        
        #ifdef ALPHATEST
            uniform float u_AlphaTestValue;
        #endif
        
        #ifdef DIFFUSEMAP
            uniform sampler2D u_DiffuseTexture;
        #endif
        
        
        #if defined(DIFFUSEMAP)||((defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT))&&(defined(SPECULARMAP)||defined(NORMALMAP)))
            varying vec2 v_Texcoord0;
        #endif
        
        #ifdef LIGHTMAP
            varying vec2 v_LightMapUV;
            uniform sampler2D u_LightMap;
        #endif
        
        varying vec3 v_Normal;
        #if defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT)
            varying vec3 v_ViewDir; 
        
            uniform vec3 u_MaterialSpecular;
            uniform float u_Shininess;
        
            #ifdef LEGACYSINGLELIGHTING
                #ifdef DIRECTIONLIGHT
                    uniform DirectionLight u_DirectionLight;
                #endif
                #ifdef POINTLIGHT
                    uniform PointLight u_PointLight;
                #endif
                #ifdef SPOTLIGHT
                    uniform SpotLight u_SpotLight;
                #endif
            #else
                uniform mat4 u_View;
                uniform vec4 u_ProjectionParams;
                uniform vec4 u_Viewport;
                uniform int u_DirationLightCount;
                uniform sampler2D u_LightBuffer;
                uniform sampler2D u_LightClusterBuffer;
            #endif
        
            #ifdef SPECULARMAP 
                uniform sampler2D u_SpecularTexture;
            #endif
        #endif
        
        #ifdef NORMALMAP 
            uniform sampler2D u_NormalTexture;
            varying vec3 v_Tangent;
            varying vec3 v_Binormal;
        #endif
        
        #ifdef FOG
            uniform float u_FogStart;
            uniform float u_FogRange;
            uniform vec3 u_FogColor;
        #endif
        
        #if defined(POINTLIGHT)||defined(SPOTLIGHT)||(defined(CALCULATE_SHADOWS)&&defined(SHADOW_CASCADE))||defined(CALCULATE_SPOTSHADOWS)
            varying vec3 v_PositionWorld;
        #endif
        
        
        #include "GlobalIllumination.glsl";//"GlobalIllumination.glsl use uniform should at front of this
        
        #if defined(CALCULATE_SHADOWS)&&!defined(SHADOW_CASCADE)
            varying vec4 v_ShadowCoord;
        #endif
        
        #if defined(CALCULATE_SPOTSHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
            varying vec4 v_SpotShadowCoord;
        #endif
        
        
        void main()
        {
            //lbb20201013
            #if defined(DIFFUSEMAP)||((defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT))&&(defined(SPECULARMAP)||defined(NORMALMAP)))
                if(v_Texcoord0.y < .0 || v_Texcoord0.y > 1.0){
                    discard;
                }
            #endif
            //lbb end

            vec3 normal;//light and SH maybe use normal
            #if defined(NORMALMAP)
                vec3 normalMapSample = texture2D(u_NormalTexture, v_Texcoord0).rgb;
                normal = normalize(NormalSampleToWorldSpace(normalMapSample, v_Normal, v_Tangent,v_Binormal));
            #else
                normal = normalize(v_Normal);
            #endif
        
            #if defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT)
                vec3 viewDir= normalize(v_ViewDir);
            #endif
        
            LayaGIInput giInput;
            #ifdef LIGHTMAP	
                giInput.lightmapUV=v_LightMapUV;
            #endif
            vec3 globalDiffuse=layaGIBase(giInput,1.0,normal);
            
            vec4 mainColor=u_DiffuseColor;
            #ifdef DIFFUSEMAP
                vec4 difTexColor=texture2D(u_DiffuseTexture, v_Texcoord0);
                mainColor=mainColor*difTexColor;
            #endif 
            #if defined(COLOR)&&defined(ENABLEVERTEXCOLOR)
                mainColor=mainColor*v_Color;
            #endif 
            
            #ifdef ALPHATEST
                if(mainColor.a<u_AlphaTestValue)
                    discard;
            #endif
        
            
            vec3 diffuse = vec3(0.0);
            vec3 specular= vec3(0.0);
            #if defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT)
                vec3 dif,spe;
                #ifdef SPECULARMAP
                    vec3 gloss=texture2D(u_SpecularTexture, v_Texcoord0).rgb;
                #else
                    #ifdef DIFFUSEMAP
                        vec3 gloss=vec3(difTexColor.a);
                    #else
                        vec3 gloss=vec3(1.0);
                    #endif
                #endif
            #endif
        
            
            
            #ifdef LEGACYSINGLELIGHTING
                #ifdef DIRECTIONLIGHT
                    LayaAirBlinnPhongDiectionLight(u_MaterialSpecular,u_Shininess,normal,gloss,viewDir,u_DirectionLight,dif,spe);
                    #if defined(CALCULATE_SHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
                        #ifdef SHADOW_CASCADE
                            vec4 shadowCoord = getShadowCoord(vec4(v_PositionWorld,1.0));
                        #else
                            vec4 shadowCoord = v_ShadowCoord;
                        #endif
                        float shadowAttenuation=sampleShadowmap(shadowCoord);
                        dif *= shadowAttenuation;
                        spe *= shadowAttenuation;
                    #endif
                    diffuse+=dif;
                    specular+=spe;
                #endif
            
                #ifdef POINTLIGHT
                    LayaAirBlinnPhongPointLight(v_PositionWorld,u_MaterialSpecular,u_Shininess,normal,gloss,viewDir,u_PointLight,dif,spe);
                    diffuse+=dif;
                    specular+=spe;
                #endif
        
                #ifdef SPOTLIGHT
                    LayaAirBlinnPhongSpotLight(v_PositionWorld,u_MaterialSpecular,u_Shininess,normal,gloss,viewDir,u_SpotLight,dif,spe);
                    #if defined(CALCULATE_SPOTSHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
                        vec4 spotShadowcoord = v_SpotShadowCoord;
                        float spotShadowAttenuation = sampleSpotShadowmap(spotShadowcoord);
                        dif *= spotShadowAttenuation;
                        spe *= spotShadowAttenuation;
                    #endif
                    diffuse+=dif;
                    specular+=spe;
                #endif
            #else
                #ifdef DIRECTIONLIGHT
                    for (int i = 0; i < MAX_LIGHT_COUNT; i++) 
                    {
                        if(i >= u_DirationLightCount)
                            break;
                        DirectionLight directionLight = getDirectionLight(u_LightBuffer,i);
                        #if defined(CALCULATE_SHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
                            if(i == 0)
                            {
                                #ifdef SHADOW_CASCADE
                                    vec4 shadowCoord = getShadowCoord(vec4(v_PositionWorld,1.0));
                                #else
                                    vec4 shadowCoord = v_ShadowCoord;
                                #endif
                                directionLight.color *= sampleShadowmap(shadowCoord);
                            }
                        #endif
                        LayaAirBlinnPhongDiectionLight(u_MaterialSpecular,u_Shininess,normal,gloss,viewDir,directionLight,dif,spe);
                        diffuse+=dif;
                        specular+=spe;
                    }
                #endif
                #if defined(POINTLIGHT)||defined(SPOTLIGHT)
                    ivec4 clusterInfo =getClusterInfo(u_LightClusterBuffer,u_View,u_Viewport, v_PositionWorld,gl_FragCoord,u_ProjectionParams);
                    #ifdef POINTLIGHT
                        for (int i = 0; i < MAX_LIGHT_COUNT; i++) 
                        {
                            if(i >= clusterInfo.x)//PointLightCount
                                break;
                            PointLight pointLight = getPointLight(u_LightBuffer,u_LightClusterBuffer,clusterInfo,i);
                            LayaAirBlinnPhongPointLight(v_PositionWorld,u_MaterialSpecular,u_Shininess,normal,gloss,viewDir,pointLight,dif,spe);
                            diffuse+=dif;
                            specular+=spe;
                        }
                    #endif
                    #ifdef SPOTLIGHT
                        for (int i = 0; i < MAX_LIGHT_COUNT; i++) 
                        {
                            if(i >= clusterInfo.y)//SpotLightCount
                                break;
                            SpotLight spotLight = getSpotLight(u_LightBuffer,u_LightClusterBuffer,clusterInfo,i);
                            #if defined(CALCULATE_SPOTSHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
                                if(i == 0)
                                {
                                    vec4 spotShadowcoord = v_SpotShadowCoord;
                                    spotLight.color *= sampleSpotShadowmap(spotShadowcoord);
                                }
                            #endif
                            LayaAirBlinnPhongSpotLight(v_PositionWorld,u_MaterialSpecular,u_Shininess,normal,gloss,viewDir,spotLight,dif,spe);
                            diffuse+=dif;
                            specular+=spe;
                        }
                    #endif
                #endif
            #endif
        
            gl_FragColor =vec4(mainColor.rgb*(globalDiffuse + diffuse),mainColor.a);
        
            #if defined(DIRECTIONLIGHT)||defined(POINTLIGHT)||defined(SPOTLIGHT)
                gl_FragColor.rgb+=specular;
            #endif
            
            #ifdef FOG
                float lerpFact=clamp((1.0/gl_FragCoord.w-u_FogStart)/u_FogRange,0.0,1.0);
                gl_FragColor.rgb=mix(gl_FragColor.rgb,u_FogColor,lerpFact);
            #endif
        }    
        `;

        const MeshBlinnPhongShadowCasterVS = `
        #include "ShadowCasterVS.glsl"

        void main()
        {
            vec4 positionCS =  shadowCasterVertex();
            gl_Position=remapGLPositionZ(positionCS);
        }
        `;

        const MeshBlinnPhongShadowCasterPS = `
        #if defined(GL_FRAGMENT_PRECISION_HIGH)// 原来的写法会被我们自己的解析流程处理，而我们的解析是不认内置宏的，导致被删掉，所以改成 if defined 了
            precision highp float;
            precision highp int;
        #else
            precision mediump float;
            precision mediump int;
        #endif

        #include "ShadowCasterFS.glsl"

        void main()
        {
            gl_FragColor=shadowCasterFragment();
        }
        `;
        var shader: Laya.Shader3D = Laya.Shader3D.add("BLINNPHONG", null, null, true);
        var subShader: Laya.SubShader = new Laya.SubShader(attributeMap, uniformMap);
        shader.addSubShader(subShader);
        subShader.addShaderPass(MeshBlinnPhongVS, MeshBlinnPhongPS, stateMap, "Forward");
        var shaderPass: Laya.ShaderPass = subShader.addShaderPass(MeshBlinnPhongShadowCasterVS, MeshBlinnPhongShadowCasterPS, stateMap, "ShadowCaster");
    }
}
