/**
 * 金属度PBR材质光滑度数据源。
 */
export enum PBRMetallicSmoothnessSource {
	/**金属度贴图的Alpha通道。*/
	MetallicGlossTextureAlpha,
	/**反射率贴图的Alpha通道。*/
	AlbedoTextureAlpha
}

/**
 * <code>PBRStandardMaterial</code> 类用于实现PBR材质。
 */
export class MyPBRMaterial extends Laya.PBRMaterial {
	/** @internal */
	static SHADERDEFINE_SMOOTHNESSSOURCE_ALBEDOTEXTURE_ALPHA: Laya.ShaderDefine;
	/** @internal */
	static SHADERDEFINE_METALLICGLOSSTEXTURE: Laya.ShaderDefine;

	/** @internal */
	static METALLICGLOSSTEXTURE: number = Laya.Shader3D.propertyNameToID("u_MetallicGlossTexture");
	/** @internal */
	static METALLIC: number = Laya.Shader3D.propertyNameToID("u_Metallic");


	/** 默认材质，禁止修改*/
	static defaultMaterial: MyPBRMaterial;

	/**
	 * @internal
	 */
	static __init__(): void {
		MyPBRMaterial.SHADERDEFINE_METALLICGLOSSTEXTURE = Laya.Shader3D.getDefineByName("METALLICGLOSSTEXTURE");
		MyPBRMaterial.SHADERDEFINE_SMOOTHNESSSOURCE_ALBEDOTEXTURE_ALPHA = Laya.Shader3D.getDefineByName("SMOOTHNESSSOURCE_ALBEDOTEXTURE_ALPHA");

		var attributeMap: any = {
			'a_Position': Laya.VertexMesh.MESH_POSITION0,
			'a_Normal': Laya.VertexMesh.MESH_NORMAL0,
			'a_Tangent0': Laya.VertexMesh.MESH_TANGENT0,
			'a_Texcoord0': Laya.VertexMesh.MESH_TEXTURECOORDINATE0,
			'a_Texcoord1': Laya.VertexMesh.MESH_TEXTURECOORDINATE1,
			'a_BoneWeights': Laya.VertexMesh.MESH_BLENDWEIGHT0,
			'a_BoneIndices': Laya.VertexMesh.MESH_BLENDINDICES0,
			'a_MvpMatrix': Laya.VertexMesh.MESH_MVPMATRIX_ROW0,
			'a_WorldMat': Laya.VertexMesh.MESH_WORLDMATRIX_ROW0
		};
		var uniformMap: any = {
			'u_Bones': Laya.Shader3D.PERIOD_CUSTOM,
			'u_MvpMatrix': Laya.Shader3D.PERIOD_SPRITE,
			'u_WorldMat': Laya.Shader3D.PERIOD_SPRITE,
			'u_LightmapScaleOffset': Laya.Shader3D.PERIOD_SPRITE,
			'u_LightMap': Laya.Shader3D.PERIOD_SPRITE,
			'u_LightMapDirection': Laya.Shader3D.PERIOD_SPRITE,
			
			'u_SimpleAnimatorTexture':Laya.Shader3D.PERIOD_SPRITE,
			'u_SimpleAnimatorParams':Laya.Shader3D.PERIOD_SPRITE,
			'u_SimpleAnimatorTextureSize':Laya.Shader3D.PERIOD_SPRITE,
			
			//反射
			'u_ReflectCubeHDRParams': Laya.Shader3D.PERIOD_SPRITE,
			'u_ReflectTexture': Laya.Shader3D.PERIOD_SPRITE,
			'u_SpecCubeProbePosition':Laya.Shader3D.PERIOD_SPRITE,
			'u_SpecCubeBoxMax':Laya.Shader3D.PERIOD_SPRITE,
			'u_SpecCubeBoxMin':Laya.Shader3D.PERIOD_SPRITE,

			'u_CameraPos': Laya.Shader3D.PERIOD_CAMERA,
			'u_View': Laya.Shader3D.PERIOD_CAMERA,
			'u_ProjectionParams': Laya.Shader3D.PERIOD_CAMERA,
			'u_Viewport': Laya.Shader3D.PERIOD_CAMERA,
			'u_ViewProjection': Laya.Shader3D.PERIOD_CAMERA,

			'u_AlphaTestValue': Laya.Shader3D.PERIOD_MATERIAL,
			'u_AlbedoColor': Laya.Shader3D.PERIOD_MATERIAL,
			'u_EmissionColor': Laya.Shader3D.PERIOD_MATERIAL,
			'u_AlbedoTexture': Laya.Shader3D.PERIOD_MATERIAL,
			'u_NormalTexture': Laya.Shader3D.PERIOD_MATERIAL,
			'u_ParallaxTexture': Laya.Shader3D.PERIOD_MATERIAL,
			'u_OcclusionTexture': Laya.Shader3D.PERIOD_MATERIAL,
			'u_EmissionTexture': Laya.Shader3D.PERIOD_MATERIAL,
			'u_Smoothness': Laya.Shader3D.PERIOD_MATERIAL,
			'u_SmoothnessScale': Laya.Shader3D.PERIOD_MATERIAL,
			'u_occlusionStrength': Laya.Shader3D.PERIOD_MATERIAL,
			'u_NormalScale': Laya.Shader3D.PERIOD_MATERIAL,
			'u_ParallaxScale': Laya.Shader3D.PERIOD_MATERIAL,
			'u_TilingOffset': Laya.Shader3D.PERIOD_MATERIAL,
			'u_MetallicGlossTexture': Laya.Shader3D.PERIOD_MATERIAL,
			'u_Metallic': Laya.Shader3D.PERIOD_MATERIAL,


			'u_AmbientColor': Laya.Shader3D.PERIOD_SCENE,
			'u_FogStart': Laya.Shader3D.PERIOD_SCENE,
			'u_FogRange': Laya.Shader3D.PERIOD_SCENE,
			'u_FogColor': Laya.Shader3D.PERIOD_SCENE,
			'u_DirationLightCount': Laya.Shader3D.PERIOD_SCENE,
			'u_LightBuffer': Laya.Shader3D.PERIOD_SCENE,
			'u_LightClusterBuffer': Laya.Shader3D.PERIOD_SCENE,

			//Shadow
			'u_ShadowBias': Laya.Shader3D.PERIOD_SCENE,
			'u_ShadowLightDirection': Laya.Shader3D.PERIOD_SCENE,
			'u_ShadowMap': Laya.Shader3D.PERIOD_SCENE,
			'u_ShadowParams': Laya.Shader3D.PERIOD_SCENE,
			'u_ShadowSplitSpheres': Laya.Shader3D.PERIOD_SCENE,
			'u_ShadowMatrices': Laya.Shader3D.PERIOD_SCENE,
			'u_ShadowMapSize': Laya.Shader3D.PERIOD_SCENE,
			//SpotShadow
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
			'u_DirectionLight.direction': Laya.Shader3D.PERIOD_SCENE,
			'u_DirectionLight.color': Laya.Shader3D.PERIOD_SCENE,
			'u_PointLight.position': Laya.Shader3D.PERIOD_SCENE,
			'u_PointLight.range': Laya.Shader3D.PERIOD_SCENE,
			'u_PointLight.color': Laya.Shader3D.PERIOD_SCENE,
			'u_SpotLight.position': Laya.Shader3D.PERIOD_SCENE,
			'u_SpotLight.direction': Laya.Shader3D.PERIOD_SCENE,
			'u_SpotLight.range': Laya.Shader3D.PERIOD_SCENE,
			'u_SpotLight.spot': Laya.Shader3D.PERIOD_SCENE,
			'u_SpotLight.color': Laya.Shader3D.PERIOD_SCENE
		};
		var stateMap = {
			's_Cull': Laya.Shader3D.RENDER_STATE_CULL,
			's_Blend': Laya.Shader3D.RENDER_STATE_BLEND,
			's_BlendSrc': Laya.Shader3D.RENDER_STATE_BLEND_SRC,
			's_BlendDst': Laya.Shader3D.RENDER_STATE_BLEND_DST,
			's_DepthTest': Laya.Shader3D.RENDER_STATE_DEPTH_TEST,
			's_DepthWrite': Laya.Shader3D.RENDER_STATE_DEPTH_WRITE
        }
        
        const PBRVS = `
            #if defined(GL_FRAGMENT_PRECISION_HIGH)
                precision highp float;
                precision highp int;
            #else
                precision mediump float;
                precision mediump int;
            #endif
            #include "Lighting.glsl";
            #include "Shadow.glsl"
            #include "PBRVSInput.glsl";
            #include "PBRVertex.glsl";

            void main()
            {
                vertexForward();
                gl_Position=remapGLPositionZ(gl_Position);
            }
        `;


        const PBRPS = `
            #if defined(GL_FRAGMENT_PRECISION_HIGH)
            precision highp float;
            precision highp int;
            #else
                precision mediump float;
                precision mediump int;
            #endif
            
            #include "Lighting.glsl";
            #include "Shadow.glsl"
            #include "PBRFSInput.glsl";
            #include "LayaPBRBRDF.glsl";
            #include "GlobalIllumination.glsl";
            // #include "PBRCore.glsl";
            
            struct FragmentCommonData{
                vec3 diffColor;
                vec3 specColor;
                float oneMinusReflectivity;
                float smoothness;
                //vec3 eyeVec;TODO:maybe can remove
                //float alpha;
                //vec3 reflUVW;
            };
            
            #if !defined(SETUP_BRDF_INPUT)//shader内部的宏需要将改成#ifdef改成#if类型 不然会被Laya的shader分析器优化掉
                #define SETUP_BRDF_INPUT metallicSetup//default is metallicSetup,also can be other. 
            #endif
            
            const mediump vec4 dielectricSpecularColor = vec4(0.220916301, 0.220916301, 0.220916301, 1.0 - 0.220916301);
            
            mediump vec3 diffuseAndSpecularFromMetallic(mediump vec3 albedo,mediump float metallic, out mediump vec3 specColor, out mediump float oneMinusReflectivity)
            {
                specColor = mix(dielectricSpecularColor.rgb, albedo, metallic);
                oneMinusReflectivity= dielectricSpecularColor.a*(1.0-metallic);//diffuse proportion
                return albedo * oneMinusReflectivity;
            }
            
            mediump float specularStrength(mediump vec3 specular)
            {
                return max (max (specular.r, specular.g), specular.b);
            }
            
            // Diffuse/Spec Energy conservation
            mediump vec3 energyConservationBetweenDiffuseAndSpecular (mediump vec3 albedo, mediump vec3 specColor, out mediump float oneMinusReflectivity)
            {
                oneMinusReflectivity = 1.0 - specularStrength(specColor);
                return albedo * (vec3(1.0) - specColor);
            }
            
            #ifdef TRANSPARENTBLEND
                mediump vec3 preMultiplyAlpha (mediump vec3 diffColor, mediump float alpha, mediump float oneMinusReflectivity,out mediump float modifiedAlpha)
                {
                    // Transparency 'removes' from Diffuse component
                    diffColor *= alpha;
                    // Reflectivity 'removes' from the rest of components, including Transparency
                    // modifiedAlpha = 1.0-(1.0-alpha)*(1.0-reflectivity) = 1.0-(oneMinusReflectivity - alpha*oneMinusReflectivity) = 1.0-oneMinusReflectivity + alpha*oneMinusReflectivity
                    modifiedAlpha = 1.0 - oneMinusReflectivity + alpha*oneMinusReflectivity;
                    return diffColor;
                }
            #endif
            
            FragmentCommonData metallicSetup(vec2 uv)
            {
                mediump vec2 metallicGloss = getMetallicGloss(uv);
                mediump float metallic = metallicGloss.x;
                mediump float smoothness = metallicGloss.y; // this is 1 minus the square root of real roughness m.
                mediump float oneMinusReflectivity;
                mediump vec3 specColor;
                mediump vec3 diffColor = diffuseAndSpecularFromMetallic(albedo(uv), metallic,/*out*/specColor,/*out*/oneMinusReflectivity);
            
                FragmentCommonData o;
                o.diffColor = diffColor;
                o.specColor = specColor;
                o.oneMinusReflectivity = oneMinusReflectivity;
                o.smoothness = smoothness;
                return o;
            }
            
            FragmentCommonData specularSetup(vec2 uv)
            {
                mediump vec4 specGloss = specularGloss(uv);
                mediump vec3 specColor = specGloss.rgb;
                mediump float smoothness = specGloss.a;
            
                mediump float oneMinusReflectivity;
                mediump vec3 diffColor = energyConservationBetweenDiffuseAndSpecular (albedo(uv), specColor, /*out*/ oneMinusReflectivity);
            
                FragmentCommonData o;
                o.diffColor = diffColor;
                o.specColor = specColor;
                o.oneMinusReflectivity = oneMinusReflectivity;
                o.smoothness = smoothness;
                return o;
            }
            
            LayaGI fragmentGI(float smoothness,vec3 eyeVec,mediump float occlusion,mediump vec2 lightmapUV,vec3 worldnormal,vec3 worldPos)
            {
                LayaGIInput giInput;
                #ifdef LIGHTMAP
                    giInput.lightmapUV=lightmapUV;
                #endif
                // giInput.worldPos = vec3(worldPos.r,worldPos.g,worldPos.b);

                vec3 worldViewDir = -eyeVec;
                mediump vec4 uvwRoughness;
                uvwRoughness.rgb = reflect(worldViewDir, worldnormal);//reflectUVW
                uvwRoughness.a= smoothnessToPerceptualRoughness(smoothness);//perceptualRoughness

                return layaGlobalIllumination(giInput,occlusion, worldnormal, uvwRoughness);
            }
            
            
            vec3 perPixelWorldNormal(vec2 uv,vec3 normal,vec3 binormal,vec3 tangent)
            {
                #ifdef NORMALTEXTURE
                    mediump vec3 normalTangent=normalInTangentSpace(uv);
                    vec3 normalWorld = normalize(tangent * normalTangent.x + binormal * normalTangent.y + normal * normalTangent.z);
                #else
                    vec3 normalWorld = normalize(normal);
                #endif
                    return normalWorld;
            }
            
            void fragmentForward()
            {
                vec2 uv;
                #if defined(ALBEDOTEXTURE)||defined(METALLICGLOSSTEXTURE)||defined(NORMALTEXTURE)||defined(EMISSIONTEXTURE)||defined(OCCLUSIONTEXTURE)||defined(PARALLAXTEXTURE)
                    #ifdef PARALLAXTEXTURE
                        uv = parallax(v_Texcoord0,normalize(v_ViewDirForParallax));
                    #else
                        uv = v_Texcoord0;
                    #endif
                #endif

                
            
                mediump float alpha = getAlpha(uv);
                #ifdef ALPHATEST
                    if(alpha<u_AlphaTestValue)
                        discard;
                #endif
            
                FragmentCommonData o = SETUP_BRDF_INPUT(uv);
                
                vec3 binormal;
                vec3 tangent;
                #ifdef NORMALTEXTURE
                    tangent = v_Tangent;
                    binormal = v_Binormal;
                #endif
            
                vec3 normal = v_Normal;
                vec3 normalWorld = perPixelWorldNormal(uv,normal,binormal,tangent);//In FS if the normal use mediump before normalize will cause precision prolem in mobile device.
                vec3 eyeVec = normalize(v_EyeVec);
                vec3 posworld = v_PositionWorld;
            
                #ifdef TRANSPARENTBLEND
                    o.diffColor=preMultiplyAlpha(o.diffColor,alpha,o.oneMinusReflectivity,/*out*/alpha);// shader relies on pre-multiply alpha-blend (srcBlend = One, dstBlend = OneMinusSrcAlpha)
                #endif
            
                mediump float occlusion = getOcclusion(uv);
                mediump vec2 lightMapUV;
                #ifdef LIGHTMAP
                    lightMapUV=v_LightMapUV;
                #endif
                float perceptualRoughness = smoothnessToPerceptualRoughness(o.smoothness);
                float roughness = perceptualRoughnessToRoughness(perceptualRoughness);
                float nv = abs(dot(normalWorld, eyeVec));
                LayaGI gi =fragmentGI(o.smoothness,eyeVec,occlusion,lightMapUV,normalWorld,posworld);
                vec4 color = LAYA_BRDF_GI(o.diffColor,o.specColor,o.oneMinusReflectivity,o.smoothness,perceptualRoughness,roughness,nv,normalWorld,eyeVec,gi);
                
                float shadowAttenuation = 1.0;
                #ifdef LEGACYSINGLELIGHTING
                    #ifdef DIRECTIONLIGHT
                        #if defined(CALCULATE_SHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
                            #ifdef SHADOW_CASCADE
                                vec4 shadowCoord = getShadowCoord(vec4(v_PositionWorld,1.0));
                            #else
                                vec4 shadowCoord = v_ShadowCoord;
                            #endif
                            shadowAttenuation=sampleShadowmap(shadowCoord);
                        #endif
                        LayaLight dirLight = layaDirectionLightToLight(u_DirectionLight,shadowAttenuation);
                        color+= LAYA_BRDF_LIGHT(o.diffColor,o.specColor,o.oneMinusReflectivity,perceptualRoughness,roughness,nv,normalWorld,eyeVec,dirLight);
                    #endif
                
                    #ifdef POINTLIGHT
                        shadowAttenuation = 1.0;
                        LayaLight poiLight = layaPointLightToLight(posworld,normalWorld,u_PointLight,shadowAttenuation);
                        color+= LAYA_BRDF_LIGHT(o.diffColor,o.specColor,o.oneMinusReflectivity,perceptualRoughness,roughness,nv,normalWorld,eyeVec,poiLight);
                    #endif
                    
                    #ifdef SPOTLIGHT
                        shadowAttenuation = 1.0;
                        #if defined(CALCULATE_SPOTSHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
                            vec4 spotShadowcoord = v_SpotShadowCoord;
                            shadowAttenuation = sampleSpotShadowmap(spotShadowcoord);
                        #endif
                        LayaLight spoLight = layaSpotLightToLight(posworld,normalWorld,u_SpotLight,shadowAttenuation);
                        color+= LAYA_BRDF_LIGHT(o.diffColor,o.specColor,o.oneMinusReflectivity,perceptualRoughness,roughness,nv,normalWorld,eyeVec,spoLight);
                    #endif
                #else
                     #ifdef DIRECTIONLIGHT
                        for (int i = 0; i < MAX_LIGHT_COUNT; i++) 
                        {
                            shadowAttenuation = 1.0;
                            if(i >= u_DirationLightCount)
                                break;
                            #if defined(CALCULATE_SHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
                                if(i == 0)
                                {
                                    #ifdef SHADOW_CASCADE
                                        vec4 shadowCoord = getShadowCoord(vec4(v_PositionWorld,1.0));
                                    #else
                                        vec4 shadowCoord = v_ShadowCoord;
                                    #endif
                                    shadowAttenuation *= sampleShadowmap(shadowCoord);
                                }
                            #endif
                            DirectionLight directionLight = getDirectionLight(u_LightBuffer,i);
                            LayaLight dirLight = layaDirectionLightToLight(directionLight,shadowAttenuation);
                             color+=LAYA_BRDF_LIGHT(o.diffColor,o.specColor,o.oneMinusReflectivity,perceptualRoughness,roughness,nv,normalWorld,eyeVec,dirLight);
                        }
                     #endif
                    #if defined(POINTLIGHT)||defined(SPOTLIGHT)
                        ivec4 clusterInfo =getClusterInfo(u_LightClusterBuffer,u_View,u_Viewport, v_PositionWorld,gl_FragCoord,u_ProjectionParams);
                        #ifdef POINTLIGHT
                            for (int i = 0; i < MAX_LIGHT_COUNT; i++) 
                            {
                                shadowAttenuation = 1.0;
                                if(i >= clusterInfo.x)//PointLightCount
                                    break;
                                PointLight pointLight = getPointLight(u_LightBuffer,u_LightClusterBuffer,clusterInfo,i);
                                LayaLight poiLight = layaPointLightToLight(posworld,normalWorld,pointLight,shadowAttenuation);
                                color+= LAYA_BRDF_LIGHT(o.diffColor,o.specColor,o.oneMinusReflectivity,perceptualRoughness,roughness,nv,normalWorld,eyeVec,poiLight);
                            }
                        #endif
                        #ifdef SPOTLIGHT
                            for (int i = 0; i < MAX_LIGHT_COUNT; i++) 
                            {
                                shadowAttenuation = 1.0;
                                if(i >= clusterInfo.y)//SpotLightCount
                                    break;
                                #if defined(CALCULATE_SPOTSHADOWS)//shader中自定义的宏不可用ifdef 必须改成if defined
                                    if(i == 0)
                                    {
                                        vec4 spotShadowcoord = v_SpotShadowCoord;
                                        shadowAttenuation= sampleSpotShadowmap(spotShadowcoord);
                                    }
                                #endif
                                SpotLight spotLight = getSpotLight(u_LightBuffer,u_LightClusterBuffer,clusterInfo,i);
                                LayaLight spoLight = layaSpotLightToLight(posworld,normalWorld,spotLight,shadowAttenuation);
                                color+= LAYA_BRDF_LIGHT(o.diffColor,o.specColor,o.oneMinusReflectivity,perceptualRoughness,roughness,nv,normalWorld,eyeVec,spoLight);
                            }
                        #endif
                    #endif
                 #endif
            
                #ifdef EMISSION
                    color.rgb += emission(uv);
                #endif
            
                #ifdef FOG
                    float lerpFact=clamp((1.0/gl_FragCoord.w-u_FogStart)/u_FogRange,0.0,1.0);
                    color.rgb=mix(color.rgb,u_FogColor,lerpFact);
                #endif
                // if(uv.x < .0 || uv.x > .1){
                //     discard;
                // }
                gl_FragColor=vec4(color.rgb,alpha);
            }

            void main()
            {
                fragmentForward();
            }
        `;

        const PBRShadowCasterVS = `
            #include "ShadowCasterVS.glsl"

            void main()
            {
                vec4 positionCS =  shadowCasterVertex();
                gl_Position=remapGLPositionZ(positionCS);
            }
        `;

        const PBRShadowCasterPS = `
            #if defined(GL_FRAGMENT_PRECISION_HIGH)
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

		var shader: Laya.Shader3D = Laya.Shader3D.add("MyPBR",attributeMap,uniformMap,true);
		var subShader: Laya.SubShader = new Laya.SubShader(attributeMap, uniformMap);
		shader.addSubShader(subShader);
		subShader.addShaderPass(PBRVS, PBRPS, stateMap, "Forward");
		subShader.addShaderPass(PBRShadowCasterVS, PBRShadowCasterPS, stateMap, "ShadowCaster");
	}

	/** @internal */
	private _smoothnessSource: PBRMetallicSmoothnessSource = 0;

	/**
	 * 金属光滑度贴图。
	 */
	get metallicGlossTexture(): Laya.BaseTexture {
		return this._shaderValues.getTexture( MyPBRMaterial.METALLICGLOSSTEXTURE);
	}

	set metallicGlossTexture(value:  Laya.BaseTexture) {
		if (value)
			this._shaderValues.addDefine( MyPBRMaterial.SHADERDEFINE_METALLICGLOSSTEXTURE);
		else
			this._shaderValues.removeDefine(MyPBRMaterial.SHADERDEFINE_METALLICGLOSSTEXTURE);

		this._shaderValues.setTexture(MyPBRMaterial.METALLICGLOSSTEXTURE, value);
	}

	/**
	 * 获取金属度,范围为0到1。
	 */
	get metallic(): number {
		return this._shaderValues.getNumber(MyPBRMaterial.METALLIC);
	}

	set metallic(value: number) {
		this._shaderValues.setNumber(MyPBRMaterial.METALLIC, Math.max(0.0, Math.min(1.0, value)));
	}

	/**
	 * 光滑度数据源,0或1。
	 */
	get smoothnessSource(): PBRMetallicSmoothnessSource {
		return this._smoothnessSource;
	}

	set smoothnessSource(value: PBRMetallicSmoothnessSource) {
		if (value)
			this._shaderValues.addDefine(MyPBRMaterial.SHADERDEFINE_SMOOTHNESSSOURCE_ALBEDOTEXTURE_ALPHA);
		else
			this._shaderValues.removeDefine(MyPBRMaterial.SHADERDEFINE_SMOOTHNESSSOURCE_ALBEDOTEXTURE_ALPHA);
		this._smoothnessSource = value;
    }
    
    // set texToord():Laya.Vector2{
    //     return  this._shaderValues.getVector2()
    // }

	/**
	 * 创建一个 <code>PBRStandardMaterial</code> 实例。
	 */
	constructor() {
		super();
		this.setShaderName("MyPBR");
		this._shaderValues.setNumber(MyPBRMaterial.METALLIC, 0.0);
	}

	/**
	 * 克隆。
	 * @return	 克隆副本。
	 * @override
	 */
	clone(): any {
		var dest: MyPBRMaterial = new MyPBRMaterial();
		this.cloneTo(dest);
		return dest;
	}
}


