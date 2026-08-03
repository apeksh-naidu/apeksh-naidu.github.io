import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const projectImageModules = import.meta.glob('./assets/projects/*.{jpg,jpeg,png,webp,avif}', {
  import: 'default',
})

const projectImageKeys = Object.entries(projectImageModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, undefined, { numeric: true }))
  .map(([modulePath]) => modulePath)

const certificateImageModules = import.meta.glob('./assets/certificates/*.{jpg,jpeg,png,webp,avif}', {
  import: 'default',
})

const certificateImageModuleByName = Object.fromEntries(
  Object.entries(certificateImageModules).map(([modulePath, loader]) => [modulePath.split('/').pop(), loader]),
)

const skillBoards = [
  {
    id: 'ansible',
    name: 'Ansible Automation',
    content:
      'Design and delivery of playbooks, roles, and reusable automation patterns to standardize provisioning, patching, and configuration at scale. Designed playbooks that agents can use as tools to securely fetch info from and also make changes to production servers.',
  },
  {
    id: 'cicd',
    name: 'DevSecOps & CI/CD',
    content:
      'Automated delivery pipelines with quality gates, security scanning, deployment controls, and release telemetry to accelerate safe changes.',
  },
  {
    id: 'agents',
    name: 'Multi Agent Systems',
    content:
      'Coordination and communication between autonomous agents to achieve complex goals efficiently and reliably.',
  },
  {
    id: 'cloud',
    name: 'Cloud & System Design',
    content:
      'Multi-cloud architecture experience covering compute, networking, IAM, observability, and cost-aware operations for production workloads. Architecture thinking focused on scalability, fault tolerance, operational visibility, and practical trade-offs across distributed systems.',
  },
]

const projects = [
  {
    id: 'vuln-agent',
    title: 'Vuln-Agent: AI-Powered Vulnerability Analysis & Remediation System',
    summary:
      'An autonomous security workflow that prioritizes vulnerabilities, recommends remediations, and accelerates patch cycles across environments.',
    details: [
      'Built a multi-agent vulnerability management flow that collects findings, prioritizes risk based on exploitability and business context, and proposes remediation options for engineering teams.',
      'Integrated LLM-assisted analysis to convert noisy scanner output into human-readable action plans and clear implementation tasks for developers and DevOps owners.',
      'Added traceable remediation stages to improve patch governance, reduce mean-time-to-remediate, and keep deployment quality high through automated checks.',
    ],
    images: projectImageKeys,
    tags: ['LangGraph', 'Python', 'Fast API', 'Node JS (Vite)','langchain-google-genai'],
  },
  {
    id: 'ansible-automation',
    title: 'Ansible: Providing LLM-powered agents a powerfull tool',
    summary:
      'Implemented Ansible automation to standardize provisioning, patching, and configuration management across environments.',
    details: [
      'Developed reusable playbooks that automate OS Upgrade, fetch and upload backup data from tools like Spectrum Protect, Veeam, Commvault, Netbackup, Networker, Rubrik etc.',
    ],
    images: [],
    tags: ['Ansible', 'Python', 'OpenShift', 'GitHub','Azure VMs'],
  },
  {
    id: 'aws',
    title: ' AWS Environment: Cloud-Based Application Deployment & Management',
    summary:
      'Used GitHub Pages and GitHub Actions to host websites and automate deployment, enabling reliable publishing and scaling of web applications.',
    details: [
      'Configured CI/CD pipelines for seamless application deployment to GitHub Pages.',
    ],
    images: [],
    tags: ['AWS', 'S3', 'Route53', 'Lambda Functions','Bedrock'],
  },
]

const certificates = [
  // Duplicate this block for each new certificate.
  {
    id: 'certified-agentic-ai-engineer',
    title: 'Certified Agentic AI Engineer',
    issuer: 'REVA Academy for Corporate Excellence - RACE, REVA University',
    issueDate: 'May 2026',
    credentialId: 'CAAIE/K26-102',
    credentialUrl: 'https://race.reva.edu.in/certified-agentic-ai/apeksh-bg',
    imageFile: 'reva-cert.jpeg',
  },
  {
    id: 'certified-ai-practitioner',
    title: 'Certified AI Practitioner',
    issuer: 'AWS',
    issueDate: 'November 2025',
    credentialId: 'ca35f581-cb73-47cd-adb8-e407e9d3dc83',
    credentialUrl: 'https://www.credly.com/badges/ca35f581-cb73-47cd-adb8-e407e9d3dc83/public_url',
    imageFile: 'aws-cert-2.jpg',
  },
  {
    id: 'certified-cloud-practitioner',
    title: 'Certified Cloud Practitioner',
    issuer: 'AWS',
    issueDate: 'September 2025',
    credentialId: '89d851b8-1a37-4b46-815f-ec36a482a1ee',
    credentialUrl: 'https://www.credly.com/badges/89d851b8-1a37-4b46-815f-ec36a482a1ee/public_url',
    imageFile: 'aws-cert-1.jpg',
  },
  {
    id: 'generative-ai-leader',
    title: 'Generative AI Leader',
    issuer: 'Google Cloud',
    issueDate: 'March 2026',
    credentialId: '2d94b4f2a5294d94a37ad565a3c8c548',
    credentialUrl: 'https://www.credly.com/badges/ca35f581-cb73-47cd-adb8-e407e9d3dc83/public_url',
    imageFile: 'google-genai.jpg',
  },
  {
    id: 'cloud-digital-leader',
    title: 'Cloud Digital Leader',
    issuer: 'Google Cloud',
    issueDate: 'May 2025',
    credentialId: '2d94b4f2a5294d94a37ad565a3c8c548',
    credentialUrl: 'https://www.credly.com/badges/5479e180-bdc2-43eb-b55d-24c527f6daca/public_url',
    imageFile: 'google-cdl.jpg',
  },
  {
    id: 'azure-developer-associate',
    title: 'Microsoft Certified: Azure Developer Associate',
    issuer: 'Microsoft Azure',
    issueDate: 'December 2024',
    credentialId: 'EA955DB82013ABDC',
    credentialUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/ApekshNaiduBG-5472/EA955DB82013ABDC?sharingId=20BA9EF84BF20117',
    imageFile: 'ms-associate.jpg',
  },
  {
    id: 'azure-administrator-associate',
    title: 'Microsoft Certified: Azure Administrator Associate',
    issuer: 'Microsoft Azure',
    issueDate: 'April 2024',
    credentialId: 'DC10EA58921A9598',
    credentialUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/ApekshNaiduBG-5472/DC10EA58921A9598?sharingId=20BA9EF84BF20117',
    imageFile: 'ms-associate.jpg',
  },
  {
    id: 'azure-ai-fundamentals',
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft Azure',
    issueDate: 'April 2024',
    credentialId: 'AAA511B59B19FBDC',
    credentialUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/ApekshNaiduBG-5472/AAA511B59B19FBDC?sharingId=20BA9EF84BF20117',
    imageFile: 'ms-fundamentals.jpg',
  },
]

const appBaseUrl = new URL(import.meta.env.BASE_URL, window.location.origin)
const appBasePath =
  appBaseUrl.pathname.length > 1 && appBaseUrl.pathname.endsWith('/')
    ? appBaseUrl.pathname.slice(0, -1)
    : appBaseUrl.pathname

const routeToPath = (route) => {
  if (route === '/') {
    return appBasePath || '/'
  }

  const normalizedRoute = route.startsWith('/') ? route : `/${route}`
  return appBasePath === '/' ? normalizedRoute : `${appBasePath}${normalizedRoute}`
}

const pathToRoute = (pathname) => {
  if (appBasePath !== '/' && pathname.startsWith(appBasePath)) {
    const scopedPath = pathname.slice(appBasePath.length)
    return scopedPath || '/'
  }

  return pathname || '/'
}

const resolveAssetPath = (assetPath) => {
  const normalizedAssetPath = assetPath.replace(/^\/+/, '')
  return new URL(normalizedAssetPath, appBaseUrl).toString()
}

const createParticleStructure = (isLowPerformanceMode, cycleSeed = 0) => {
  const seedJitter = (cycleSeed % 11) * 0.001
  const nodeCount = isLowPerformanceMode ? 20 : 60
  const clusterRadius = isLowPerformanceMode ? 24 : 30

  const nodes = Array.from({ length: nodeCount }, (_, index) => {
    const angle = (Math.random() + seedJitter) * Math.PI * 2
    const radius = Math.sqrt(Math.random() + seedJitter) * clusterRadius
    const drift = 0.25 + Math.random() * 0.35

    return {
      id: `node-${index}`,
      x: 50 + Math.cos(angle) * radius,
      y: 50 + Math.sin(angle) * radius * 0.82,
      driftX: (Math.random() > 0.5 ? 1 : -1) * drift,
      driftY: (Math.random() > 0.5 ? 1 : -1) * drift * 0.85,
      burnDelay: `${(Math.random() * 3.6).toFixed(2)}s`,
      burnDuration: `${(3.4 + Math.random() * 2.6).toFixed(2)}s`,
      driftDuration: `${(7.8 + Math.random() * 4.4).toFixed(2)}s`,
    }
  })

  const maxDistance = isLowPerformanceMode ? 8.5 : 11
  const links = []
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const dx = nodes[i].x - nodes[j].x
      const dy = nodes[i].y - nodes[j].y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < maxDistance) {
        links.push({
          id: `${nodes[i].id}-${nodes[j].id}`,
          from: nodes[i],
          to: nodes[j],
          opacity: (1 - distance / maxDistance) * 0.5,
          sparkDelay: `${(Math.random() * 2.8).toFixed(2)}s`,
          sparkDuration: `${(2.8 + Math.random() * 2.4).toFixed(2)}s`,
        })
      }
    }
  }

  const hub = { cx: 50, cy: 50 }
  const spokeCount = isLowPerformanceMode ? 6 : 10
  const spokes = Array.from({ length: spokeCount }, (_, index) => {
    const angle = (index / spokeCount) * Math.PI * 2 + Math.random() * 0.35
    const length = 14 + Math.random() * 16

    return {
      id: `spoke-${index}`,
      x2: hub.cx + Math.cos(angle) * length,
      y2: hub.cy + Math.sin(angle) * length * 0.82,
      glowDelay: `${(Math.random() * 2.5).toFixed(2)}s`,
      glowDuration: `${(3.8 + Math.random() * 2.2).toFixed(2)}s`,
    }
  })

  return { nodes, links, hub, spokes }
}

const createStarField = (isLowPerformanceMode, cycleSeed = 0) =>
  Array.from({ length: isLowPerformanceMode ? 20 : 72 }, (_, index) => ({
    id: `star-${index}`,
    x: ((Math.random() + cycleSeed * 0.0009) % 1) * 100,
    y: ((Math.random() + cycleSeed * 0.0013) % 1) * 100,
    radius: 0.06 + Math.random() * 0.22,
    opacity: 0.08 + Math.random() * 0.18,
    delay: `${(Math.random() * 5.6).toFixed(2)}s`,
    duration: `${(4.6 + Math.random() * 4.4).toFixed(2)}s`,
  }))

const themeBlue = {
  dot: '#4da9ff',
  dotGlow: 'rgba(77, 169, 255, 0.55)',
  link: '#4da9ff',
  hubCore: '#2f8dff',
  hubGlow: 'rgba(47, 141, 255, 0.8)',
  haloInner: 'rgba(79, 160, 255, 0.42)',
  haloMid: 'rgba(120, 190, 255, 0.16)',
  beam: '#4da9ff',
}

const themeRed = {
  dot: '#ff3b4d',
  dotGlow: 'rgba(255, 59, 77, 0.55)',
  link: '#ff3b4d',
  hubCore: '#ff1030',
  hubGlow: 'rgba(255, 16, 48, 0.85)',
  haloInner: 'rgba(255, 40, 60, 0.42)',
  haloMid: 'rgba(255, 90, 100, 0.16)',
  beam: '#ff3b4d',
}

const themeBlack = {
  dot: '#141414',
  dotGlow: 'rgba(20, 20, 20, 0.42)',
  link: '#1b1b1b',
  hubCore: '#121212',
  hubGlow: 'rgba(26, 26, 26, 0.68)',
  haloInner: 'rgba(22, 22, 22, 0.3)',
  haloMid: 'rgba(22, 22, 22, 0.1)',
  beam: '#1a1a1a',
}

const themePurple = {
  dot: '#7a4cff',
  dotGlow: 'rgba(122, 76, 255, 0.58)',
  link: '#7a4cff',
  hubCore: '#8d63ff',
  hubGlow: 'rgba(141, 99, 255, 0.88)',
  haloInner: 'rgba(141, 99, 255, 0.38)',
  haloMid: 'rgba(141, 99, 255, 0.16)',
  beam: '#8c62ff',
}

const themeGold = {
  dot: '#ffcf57',
  dotGlow: 'rgba(255, 207, 87, 0.62)',
  link: '#f5c648',
  hubCore: '#ffde73',
  hubGlow: 'rgba(255, 215, 112, 0.9)',
  haloInner: 'rgba(255, 206, 92, 0.46)',
  haloMid: 'rgba(255, 236, 170, 0.2)',
  beam: '#ffd56b',
}

function ParticleField({ theme, isLowPerformanceMode }) {
  const [reactiveField, setReactiveField] = useState({
    x: 0,
    y: 0,
    energy: 0,
  })
  const [animationCycle, setAnimationCycle] = useState(0)
  const particleStructure = useMemo(
    () => createParticleStructure(isLowPerformanceMode, animationCycle),
    [animationCycle, isLowPerformanceMode],
  )
  const starField = useMemo(
    () => createStarField(isLowPerformanceMode, animationCycle),
    [animationCycle, isLowPerformanceMode],
  )

  useEffect(() => {
    if (isLowPerformanceMode) {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      setAnimationCycle((current) => current + 1)
    }, 60000)

    return () => window.clearInterval(intervalId)
  }, [isLowPerformanceMode])

  useEffect(() => {
    if (isLowPerformanceMode) {
      return undefined
    }

    let frameId = 0
    let nextReactiveField = { x: 0, y: 0, energy: 0 }

    const commitReactiveField = () => {
      setReactiveField(nextReactiveField)
      frameId = 0
    }

    const queueReactiveField = (field) => {
      nextReactiveField = field
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(commitReactiveField)
      }
    }

    const handlePointerMove = (event) => {
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      const normalizedX = Math.max(-1, Math.min(1, (event.clientX - centerX) / centerX))
      const normalizedY = Math.max(-1, Math.min(1, (event.clientY - centerY) / centerY))
      const energy = Math.min(1, Math.sqrt(normalizedX ** 2 + normalizedY ** 2) * 0.9)

      queueReactiveField({
        x: normalizedX * 7,
        y: normalizedY * 5.4,
        energy,
      })
    }

    const resetReactiveField = () => {
      queueReactiveField({
        x: 0,
        y: 0,
        energy: 0,
      })
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerleave', resetReactiveField)
    window.addEventListener('blur', resetReactiveField)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', resetReactiveField)
      window.removeEventListener('blur', resetReactiveField)
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [isLowPerformanceMode])

  return (
    <div className={`particle-layer${isLowPerformanceMode ? ' particle-layer-lite' : ''}`} aria-hidden="true">
      <div
        className="particle-reactor-shell"
        style={{
          '--reactive-x': `${reactiveField.x}px`,
          '--reactive-y': `${reactiveField.y}px`,
          '--reactive-energy': reactiveField.energy,
        }}
      >
        <svg
          key={`particle-cycle-${animationCycle}`}
          className="particle-network"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="particleHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={theme.haloInner} />
              <stop offset="60%" stopColor={theme.haloMid} />
              <stop offset="100%" stopColor={theme.haloMid} stopOpacity="0" />
            </radialGradient>

            {particleStructure.spokes.map((spoke) => (
              <linearGradient
                key={`grad-${spoke.id}`}
                id={`beamGrad-${spoke.id}`}
                gradientUnits="userSpaceOnUse"
                x1={particleStructure.hub.cx}
                y1={particleStructure.hub.cy}
                x2={spoke.x2}
                y2={spoke.y2}
              >
                <stop offset="0%" stopColor={theme.beam} stopOpacity="0.6" />
                <stop offset="100%" stopColor={theme.beam} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>

          {starField.map((star) => (
            <circle
              key={star.id}
              className="particle-star"
              cx={star.x}
              cy={star.y}
              r={star.radius}
              fill={theme.dot}
              style={{
                '--star-base-opacity': star.opacity,
                '--star-delay': star.delay,
                '--star-duration': star.duration,
              }}
            />
          ))}

          {particleStructure.links.map((link) => (
            <line
              key={link.id}
              className="particle-link"
              x1={link.from.x}
              y1={link.from.y}
              x2={link.to.x}
              y2={link.to.y}
              stroke={theme.link}
              style={{
                opacity: link.opacity,
                '--spark-delay': link.sparkDelay,
                '--spark-duration': link.sparkDuration,
              }}
            />
          ))}

          {particleStructure.nodes.map((node) => (
            <circle
              key={node.id}
              className="particle-dot"
              cx={node.x}
              cy={node.y}
              r="0.3"
              fill={theme.dot}
              style={{
                filter: `drop-shadow(0 0 0.5px ${theme.dotGlow})`,
                '--dot-burn-delay': node.burnDelay,
                '--dot-burn-duration': node.burnDuration,
                '--dot-drift-duration': node.driftDuration,
                '--dot-drift-x': `${node.driftX}px`,
                '--dot-drift-y': `${node.driftY}px`,
              }}
            />
          ))}

          {particleStructure.spokes.map((spoke) => (
            <line
              key={spoke.id}
              className="particle-beam"
              x1={particleStructure.hub.cx}
              y1={particleStructure.hub.cy}
              x2={spoke.x2}
              y2={spoke.y2}
              stroke={`url(#beamGrad-${spoke.id})`}
              style={{
                '--beam-glow-delay': spoke.glowDelay,
                '--beam-glow-duration': spoke.glowDuration,
              }}
            />
          ))}

          {particleStructure.spokes.map((spoke) => (
            <circle
              key={`${spoke.id}-tip`}
              className="particle-dot"
              cx={spoke.x2}
              cy={spoke.y2}
              r="0.35"
              fill={theme.dot}
              style={{
                filter: `drop-shadow(0 0 0.5px ${theme.dotGlow})`,
                '--dot-burn-delay': spoke.glowDelay,
                '--dot-burn-duration': spoke.glowDuration,
                '--dot-drift-duration': '6.5s',
                '--dot-drift-x': '0.2px',
                '--dot-drift-y': '-0.2px',
              }}
            />
          ))}

          <circle
            className="particle-hub-pulse"
            cx={particleStructure.hub.cx}
            cy={particleStructure.hub.cy}
            r="9"
            fill="url(#particleHalo)"
          />
          <circle
            className="particle-hub-pulse particle-hub-core"
            cx={particleStructure.hub.cx}
            cy={particleStructure.hub.cy}
            r="1.3"
            fill={theme.hubCore}
            style={{ filter: `drop-shadow(0 0 1.5px ${theme.hubGlow})` }}
          />
        </svg>
      </div>
    </div>
  )
}

function App() {
  const [path, setPath] = useState(pathToRoute(window.location.pathname))
  const [activeImage, setActiveImage] = useState(null)
  const [activeDashboardSection, setActiveDashboardSection] = useState('skills')
  const [activeSkillId, setActiveSkillId] = useState(skillBoards[0].id)
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [activeCertificateSlide, setActiveCertificateSlide] = useState(0)
  const [isProjectAutoScroll, setIsProjectAutoScroll] = useState(true)
  const [isCertificateAutoScroll, setIsCertificateAutoScroll] = useState(true)
  const [isLightMode, setIsLightMode] = useState(false)
  const [isResumePulseActive, setIsResumePulseActive] = useState(false)
  const [isPageVisible, setIsPageVisible] = useState(() => !document.hidden)
  const [projectImageSrcByKey, setProjectImageSrcByKey] = useState({})
  const [certificateImageSrcByFile, setCertificateImageSrcByFile] = useState({})
  const [isLowPerformanceMode, setIsLowPerformanceMode] = useState(false)
  const [activeContact, setActiveContact] = useState(null)
  const [copiedContact, setCopiedContact] = useState(null)
  const resumePulseTimeoutRef = useRef(null)
  const normalizedPath = path.endsWith('/') ? path.slice(0, -1) : path
  const isPortfolioPage = normalizedPath === '/portfolio'
  const isProjectAutoScrollActive = isProjectAutoScroll && !isLowPerformanceMode
  const isCertificateAutoScrollActive = isCertificateAutoScroll && !isLowPerformanceMode
  const certificateSlides = useMemo(() => {
    const slides = []
    for (let index = 0; index < certificates.length; index += 2) {
      slides.push(certificates.slice(index, index + 2))
    }
    return slides
  }, [])
  const certificateSlideCount = certificateSlides.length
  useEffect(() => {
    const mobileViewport = window.matchMedia('(max-width: 760px)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')

    const updatePerformanceMode = () => {
      setIsLowPerformanceMode(mobileViewport.matches || reducedMotion.matches || coarsePointer.matches)
    }

    updatePerformanceMode()
    mobileViewport.addEventListener('change', updatePerformanceMode)
    reducedMotion.addEventListener('change', updatePerformanceMode)
    coarsePointer.addEventListener('change', updatePerformanceMode)

    return () => {
      mobileViewport.removeEventListener('change', updatePerformanceMode)
      reducedMotion.removeEventListener('change', updatePerformanceMode)
      coarsePointer.removeEventListener('change', updatePerformanceMode)
    }
  }, [])

  const ensureProjectImageLoaded = useCallback(
    async (imageKey) => {
      if (projectImageSrcByKey[imageKey]) {
        return projectImageSrcByKey[imageKey]
      }

      const imageLoader = projectImageModules[imageKey]
      if (!imageLoader) {
        return null
      }

      const sourcePath = await imageLoader()
      setProjectImageSrcByKey((current) => (current[imageKey] ? current : { ...current, [imageKey]: sourcePath }))
      return sourcePath
    },
    [projectImageSrcByKey],
  )

  const ensureCertificateImageLoaded = useCallback(
    async (imageFile) => {
      if (certificateImageSrcByFile[imageFile]) {
        return certificateImageSrcByFile[imageFile]
      }

      const imageLoader = certificateImageModuleByName[imageFile]
      if (!imageLoader) {
        return null
      }

      const sourcePath = await imageLoader()
      setCertificateImageSrcByFile((current) =>
        current[imageFile] ? current : { ...current, [imageFile]: sourcePath },
      )
      return sourcePath
    },
    [certificateImageSrcByFile],
  )

  const handleContactClick = (contactType) => {
    setActiveContact(contactType)
    setCopiedContact(null)
  }

  const handleContactCopy = async (contactType, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedContact(contactType)
      setTimeout(() => {
        setCopiedContact((current) => (current === contactType ? null : current))
      }, 1800)
    } catch {
      setCopiedContact(null)
    }
  }

  const handlePreviewStep = useCallback((direction) => {
    setActiveImage((currentImage) => {
      if (!currentImage || currentImage.kind !== 'project') {
        return currentImage
      }

      const currentProject = projects.find((project) => project.id === currentImage.projectId)
      if (!currentProject || currentProject.images.length < 2) {
        return currentImage
      }

      const total = currentProject.images.length
      const nextIndex =
        direction === 'prev'
          ? (currentImage.imageIndex - 1 + total) % total
          : (currentImage.imageIndex + 1) % total
      const nextImageKey = currentProject.images[nextIndex]
      const nextImageSource = projectImageSrcByKey[nextImageKey]
      if (!nextImageSource) {
        return currentImage
      }

      return {
        kind: 'project',
        projectId: currentImage.projectId,
        imageIndex: nextIndex,
        src: nextImageSource,
        alt: `${currentProject.title} screenshot ${nextIndex + 1}`,
      }
    })
  }, [projectImageSrcByKey])

  useEffect(() => {
    if (!activeImage) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveImage(null)
        return
      }

      if (event.key === 'ArrowLeft') {
        handlePreviewStep('prev')
        return
      }

      if (event.key === 'ArrowRight') {
        handlePreviewStep('next')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeImage, handlePreviewStep])

  useEffect(() => {
    const handlePathChange = () => setPath(pathToRoute(window.location.pathname))
    window.addEventListener('popstate', handlePathChange)
    return () => window.removeEventListener('popstate', handlePathChange)
  }, [])

  useEffect(
    () => () => {
      if (resumePulseTimeoutRef.current) {
        window.clearTimeout(resumePulseTimeoutRef.current)
      }
    },
    [],
  )

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(!document.hidden)
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  useEffect(() => {
    if (!isPortfolioPage || activeDashboardSection !== 'projects') {
      return
    }

    const activeProject = projects[activeProjectIndex]
    if (!activeProject || activeProject.images.length === 0) {
      return
    }

    activeProject.images.forEach((imageKey) => {
      ensureProjectImageLoaded(imageKey).catch((error) => {
        console.error(`Failed to load project image: ${imageKey}`, error)
      })
    })
  }, [activeDashboardSection, activeProjectIndex, ensureProjectImageLoaded, isPortfolioPage])

  useEffect(() => {
    if (!isPortfolioPage || activeDashboardSection !== 'certifications' || certificateSlideCount < 1) {
      return
    }

    const activeSlide = certificateSlides[activeCertificateSlide] ?? []
    activeSlide.forEach((certificate) => {
      if (!certificate.imageFile) {
        return
      }
      ensureCertificateImageLoaded(certificate.imageFile).catch((error) => {
        console.error(`Failed to load certificate image: ${certificate.imageFile}`, error)
      })
    })
  }, [
    activeDashboardSection,
    activeCertificateSlide,
    certificateSlideCount,
    certificateSlides,
    ensureCertificateImageLoaded,
    isPortfolioPage,
  ])

  useEffect(() => {
    if (
      !isPortfolioPage ||
      !isPageVisible ||
      activeDashboardSection !== 'projects' ||
      !isProjectAutoScrollActive ||
      projects.length < 2
    ) {
      return undefined
    }

    const interval = window.setInterval(() => {
      setActiveProjectIndex((currentIndex) => (currentIndex + 1) % projects.length)
    }, 5200)

    return () => window.clearInterval(interval)
  }, [isPortfolioPage, isPageVisible, activeDashboardSection, isProjectAutoScrollActive])

  const navigateTo = (event, nextRoute) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (event.button !== undefined && event.button !== 0)
    ) {
      return
    }

    event.preventDefault()

    const nextPath = routeToPath(nextRoute)

    if (window.location.pathname === nextPath) {
      return
    }

    window.history.pushState({}, '', nextPath)
    setPath(nextRoute)
    setActiveImage(null)
  }

  const activeSkill = skillBoards.find((skill) => skill.id === activeSkillId) ?? skillBoards[0]
  const particleTheme = isPortfolioPage
    ? isLightMode
      ? isResumePulseActive
        ? themePurple
        : themeBlack
      : isResumePulseActive
        ? themeGold
        : themeRed
    : themeBlue

  const handleResumeClick = () => {
    setIsResumePulseActive(true)

    if (resumePulseTimeoutRef.current) {
      window.clearTimeout(resumePulseTimeoutRef.current)
    }

    resumePulseTimeoutRef.current = window.setTimeout(() => {
      setIsResumePulseActive(false)
      resumePulseTimeoutRef.current = null
    }, 1600)
  }

  const handleProjectDirection = (direction) => {
    setIsProjectAutoScroll(false)
    setActiveProjectIndex((currentIndex) => {
      if (direction === 'prev') {
        return (currentIndex - 1 + projects.length) % projects.length
      }

      return (currentIndex + 1) % projects.length
    })
  }

  useEffect(() => {
    if (
      !isPortfolioPage ||
      !isPageVisible ||
      activeDashboardSection !== 'certifications' ||
      !isCertificateAutoScrollActive ||
      certificateSlideCount < 2
    ) {
      return undefined
    }

    const interval = window.setInterval(() => {
      setActiveCertificateSlide((currentSlide) => (currentSlide + 1) % certificateSlideCount)
    }, 5200)

    return () => window.clearInterval(interval)
  }, [isPortfolioPage, isPageVisible, activeDashboardSection, isCertificateAutoScrollActive, certificateSlideCount])

  const handleCertificateDirection = (direction) => {
    if (certificateSlideCount < 2) {
      return
    }

    setIsCertificateAutoScroll(false)

    setActiveCertificateSlide((currentSlide) => {
      if (direction === 'prev') {
        return (currentSlide - 1 + certificateSlideCount) % certificateSlideCount
      }

      return (currentSlide + 1) % certificateSlideCount
    })
  }

  return (
    <div className={isPortfolioPage ? `portfolio-shell${isLightMode ? ' light-mode' : ''}` : 'home-shell'}>
      <ParticleField theme={particleTheme} isLowPerformanceMode={isLowPerformanceMode} />

      {!isPortfolioPage ? (
        <>
          <header className="home-header">
            <p className="brand">Apeksh Naidu</p>
          </header>

          <main className="home-main">
            <section className="home-intro">
              <h1>Hello</h1>
              <p>
                I'm a DevOps and AI Platform engineer focused on cloud-scale automation, secure delivery,
                and platform intelligence.
              </p>
            </section>

            <section className="home-boards" aria-label="Home navigation boards">
              <article className="home-board home-board-portfolio">
                <h2>Portfolio</h2>
                <p>Explore projects, skills, and implementation stories.</p>
                <a
                  className="board-btn"
                  href={routeToPath('/portfolio')}
                  onClick={(event) => navigateTo(event, '/portfolio')}
                >
                  Go To Portfolio
                </a>
              </article>

              <article className="home-board" id="about-me">
                <h2>About Me</h2>
                <p>
                  I build reliable cloud platforms and agentic workflows that convert complex
                  operations into measurable business outcomes.
                </p>
                <p>
                  I work across DevOps, security automation, CI/CD, and infrastructure engineering
                  with a strong focus on maintainable systems.
                </p>
              </article>
            </section>
          </main>
        </>
      ) : (
        <>
          <header className="site-header">
            <div className="site-header-start">
              <a className="brand brand-home-link" href={routeToPath('/')} onClick={(event) => navigateTo(event, '/')}>
                Home
              </a>
              <button
                type="button"
                className="theme-toggle"
                onClick={() => setIsLightMode((current) => !current)}
                aria-pressed={isLightMode}
                aria-label={isLightMode ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                <span className={`theme-icon ${isLightMode ? '' : 'active'}`} aria-hidden="true">
                  ☾
                </span>
                <span className={`theme-icon ${isLightMode ? 'active' : ''}`} aria-hidden="true">
                  ☀
                </span>
              </button>
            </div>
            <div className="header-links">
              <a href="https://github.com/CoderBonker" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/apeksh-naidu-b-g-14990121b" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <button
                type="button"
                className="contact-icon-btn"
                onClick={() => handleContactClick('email')}
                aria-label="Show email"
              >
                ✉
              </button>
              <button
                type="button"
                className="contact-icon-btn"
                onClick={() => handleContactClick('phone')}
                aria-label="Show phone number"
              >
                ☎
              </button>
              {activeContact === 'email' && (
                <button
                  type="button"
                  className="contact-reveal-btn"
                  onClick={() => handleContactCopy('email', 'apekshbg0402@gmail.com')}
                  aria-label="Copy email address"
                  title="Click to copy info to your clipboard"
                >
                  {copiedContact === 'email' ? 'Copied: apekshbg0402@gmail.com' : 'apekshbg0402@gmail.com'}
                </button>
              )}
              {activeContact === 'phone' && (
                <button
                  type="button"
                  className="contact-reveal-btn"
                  onClick={() => handleContactCopy('phone', '+91 76191 53351')}
                  aria-label="Copy phone number"
                  title="Click to copy info to your clipboard"
                >
                  {copiedContact === 'phone' ? 'Copied: +91 76191 53351' : '+91 76191 53351'}
                </button>
              )}
            </div>
          </header>

          <main>
            <section className="hero-section">
              <div className="hero-copy">
                <h1>Apeksh Naidu B G</h1>
                <p className="title">DevOps and AI Platform Engineer</p>
                <p className="summary">
                  Automation Engineer specializing in DevOps, cloud infrastructure, and AI agents,
                  building scalable platforms that accelerate operations and business value.
                </p>
                <a
                  className="resume-btn"
                  href={resolveAssetPath('assets/Apeksh-Naidu-B-G-Resume.pdf')}
                  onClick={handleResumeClick}
                  download
                >
                  Download Resume
                </a>
              </div>

              <div className="hero-panel" aria-hidden="true">
                <p>Ansible & DevOps Practices</p>
                <p>Safe & Reliable AI Integration</p>
                <p>Process Automation</p>
              </div>
            </section>

            <section className="dashboard-section" id="dashboard">
              <h2>Dashboard</h2>

              <div className="dashboard-subsection-nav" role="tablist" aria-label="Dashboard subsections">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDashboardSection === 'skills'}
                  className={`dashboard-subsection-btn ${activeDashboardSection === 'skills' ? 'active' : ''}`}
                  onClick={() => setActiveDashboardSection('skills')}
                >
                  Skills
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDashboardSection === 'projects'}
                  className={`dashboard-subsection-btn ${activeDashboardSection === 'projects' ? 'active' : ''}`}
                  onClick={() => setActiveDashboardSection('projects')}
                >
                  Projects
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDashboardSection === 'certifications'}
                  className={`dashboard-subsection-btn ${activeDashboardSection === 'certifications' ? 'active' : ''}`}
                  onClick={() => setActiveDashboardSection('certifications')}
                >
                  <span className="certification-path-label">Certification Path</span>
                </button>
              </div>

              {activeDashboardSection === 'skills' ? (
                <>
                  <div className="skill-board-grid">
                    {skillBoards.map((skill) => (
                      <button
                        type="button"
                        key={skill.id}
                        className={`skill-board ${activeSkillId === skill.id ? 'active' : ''}`}
                        onClick={() => setActiveSkillId(skill.id)}
                      >
                        {skill.name}
                      </button>
                    ))}
                  </div>

                  <div className="skill-content-panel" key={activeSkill.id}>
                    <h3>{activeSkill.name}</h3>
                    <p>{activeSkill.content}</p>
                  </div>
                </>
              ) : activeDashboardSection === 'projects' ? (
                <div className="projects-section" id="projects">
                  <div className="projects-header-row">
                    <h2>Projects</h2>
                    {projects.length > 1 && (
                      <p className={`projects-next-hint ${isProjectAutoScrollActive ? '' : 'paused'}`} aria-live="polite">
                        Next → {projects[(activeProjectIndex + 1) % projects.length].title} ..
                      </p>
                    )}
                  </div>

                  <div className="projects-carousel">
                    <button
                      type="button"
                      className="projects-nav projects-nav-left"
                      onClick={() => handleProjectDirection('prev')}
                      aria-label="Previous project"
                    >
                      ←
                    </button>
                    <div className="projects-viewport">
                      <div
                        className="projects-track"
                        style={{ transform: `translateX(-${activeProjectIndex * 100}%)` }}
                      >
                        {projects.map((project) => (
                          <article
                            className="project-card"
                            key={project.id}
                            onClick={() => setIsProjectAutoScroll(false)}
                          >
                            <h3>{project.title}</h3>
                            <p className="project-summary">{project.summary}</p>

                            {project.images.length > 0 && (
                              <div className="project-gallery" aria-label={`${project.title} images`}>
                                {project.images.map((imageKey, index) => {
                                  const imagePath = projectImageSrcByKey[imageKey] ?? null
                                  return (
                                  <figure className="project-image-slot" key={`${project.id}-${index}-${imageKey}`}>
                                    <button
                                      type="button"
                                      className="project-image-trigger"
                                      onClick={async () => {
                                        const sourcePath = imagePath ?? (await ensureProjectImageLoaded(imageKey))
                                        if (!sourcePath) {
                                          return
                                        }
                                        setActiveImage({
                                          kind: 'project',
                                          projectId: project.id,
                                          imageIndex: index,
                                          src: sourcePath,
                                          alt: `${project.title} screenshot ${index + 1}`,
                                        })
                                      }}
                                      aria-label={`Open full preview for ${project.title} screenshot ${index + 1}`}
                                    >
                                      {imagePath ? (
                                        <img
                                          src={imagePath}
                                          alt={`${project.title} screenshot ${index + 1}`}
                                          loading="lazy"
                                          decoding="async"
                                        />
                                      ) : (
                                        <span className="project-image-placeholder" aria-hidden="true">
                                          Loading...
                                        </span>
                                      )}
                                    </button>
                                  </figure>
                                  )
                                })}
                              </div>
                            )}

                            <div className="project-details">
                              {project.details.map((detail) => (
                                <p key={detail}>{detail}</p>
                              ))}
                            </div>

                            <div className="project-tags">
                              {project.tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                              ))}
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="projects-nav projects-nav-right"
                      onClick={() => handleProjectDirection('next')}
                      aria-label="Next project"
                    >
                      →
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {certificates.length === 0 ? (
                    <p className="certificates-empty">
                      Add certificate cards in `certificates` (title, issuer, date, public credential URL, and image).
                    </p>
                  ) : (
                    <div className="certificates-carousel">
                      <button
                        type="button"
                        className="certificates-nav certificates-nav-left"
                        onClick={() => handleCertificateDirection('prev')}
                        aria-label="Previous certificate slide"
                        disabled={certificateSlideCount < 2}
                      >
                        ←
                      </button>
                      <div className="certificates-viewport">
                        <div
                          className="certificates-track"
                          style={{ transform: `translateX(-${activeCertificateSlide * 100}%)` }}
                        >
                          {certificateSlides.map((slide, slideIndex) => (
                            <div className="certificate-slide" key={`certificate-slide-${slideIndex}`}>
                              {slide.map((certificate) => {
                                const imageSrc = certificateImageSrcByFile[certificate.imageFile] ?? null
                                const hasImageAsset = Boolean(certificateImageModuleByName[certificate.imageFile])
                                return (
                                  <article
                                    className="certificate-card"
                                    key={certificate.id}
                                    onClick={() => setIsCertificateAutoScroll(false)}
                                  >
                                    {hasImageAsset ? (
                                      <button
                                        type="button"
                                        className="certificate-image-trigger"
                                        onClick={async () => {
                                          const sourcePath =
                                            imageSrc ?? (await ensureCertificateImageLoaded(certificate.imageFile))
                                          if (!sourcePath) {
                                            return
                                          }
                                          setActiveImage({
                                            kind: 'certificate',
                                            certificateId: certificate.id,
                                            src: sourcePath,
                                            alt: `${certificate.title} certificate`,
                                          })
                                        }}
                                        aria-label={`Open full preview for ${certificate.title}`}
                                      >
                                        {imageSrc ? (
                                          <img
                                            src={imageSrc}
                                            alt={`${certificate.title} certificate`}
                                            className="certificate-image"
                                            loading="lazy"
                                            decoding="async"
                                          />
                                        ) : (
                                          <span className="certificate-image-placeholder" aria-hidden="true">
                                            Loading...
                                          </span>
                                        )}
                                      </button>
                                    ) : (
                                      <div className="certificate-image-placeholder" aria-hidden="true">
                                        Add image
                                      </div>
                                    )}

                                    <h3>{certificate.title}</h3>
                                    <p className="certificate-meta">{certificate.issuer}</p>
                                    <p className="certificate-meta">{certificate.issueDate}</p>
                                    {certificate.credentialId && (
                                      <div className="certificate-id-row">
                                        <span className="certificate-id">Credential ID:</span>
                                        <span className="certificate-id-value">{certificate.credentialId}</span>
                                      </div>
                                    )}
                                    <a
                                      className="certificate-link"
                                      href={certificate.credentialUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      View Credential
                                    </a>
                                  </article>
                                )
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="certificates-nav certificates-nav-right"
                        onClick={() => handleCertificateDirection('next')}
                        aria-label="Next certificate slide"
                        disabled={certificateSlideCount < 2}
                      >
                        →
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>

          </main>

          <footer className="site-footer">
            <p>Built by Apeksh for GitHub Pages using React</p>
          </footer>

          {activeImage && (
            <div
              className="image-preview-overlay"
              onClick={() => setActiveImage(null)}
              role="dialog"
              aria-modal="true"
              aria-label="Project image preview"
            >
              <div className="image-preview-panel" onClick={(event) => event.stopPropagation()}>
                {activeImage.kind === 'project' &&
                  (projects.find((project) => project.id === activeImage.projectId)?.images.length ?? 0) > 1 && (
                  <>
                    <button
                      type="button"
                      className="image-preview-nav image-preview-nav-left"
                      onClick={() => handlePreviewStep('prev')}
                      aria-label="Previous image"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="image-preview-nav image-preview-nav-right"
                      onClick={() => handlePreviewStep('next')}
                      aria-label="Next image"
                    >
                      →
                    </button>
                  </>
                )}
                <img src={activeImage.src} alt={activeImage.alt} decoding="async" />
              </div>
            </div>
          )}
        </>
      )}

      {!isPortfolioPage && (
        <footer className="home-footer">
          <p>Click Portfolio to view detailed work.</p>
        </footer>
      )}
    </div>
  )
}

export default App
