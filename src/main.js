// Pastoralism Atlas: a MapLibre story map for pastoral landscapes.


// ============================================================
// IMPORTS
// ============================================================

import * as maplibregl from 'maplibre-gl';

import 'maplibre-gl/dist/maplibre-gl.css';
import './style.css';

import {
  CASE_STUDIES,
  CHAPTER_DIALOGUES as HIMACHAL_DIALOGUES,
  IMAGES,
  ELEVATION_RANGES,
  SEASON_COLORS,
  SEASON_CYCLES,
  STORY as HIMACHAL_STORY,
  STORY_REGISTRY
} from './stories/index.js';

import {
  createCameraComposer,
  getCurrentCamera
} from './atlas/camera-composer.js';
import { createMiniMap } from './atlas/mini-map.js';
import { createElevationProfile } from './atlas/elevation-profile.js';
import { createJourneyControls } from './atlas/journey-controls.js';

import {
  MAP_ASSETS
} from './atlas/map-assets.js';

import workerUrl from
  'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

maplibregl.setWorkerUrl(workerUrl);


// ============================================================
// FILE PATHS
// ============================================================

const ROUTE_URL = MAP_ASSETS.himachal.route;
const ISPUR_DARCHA_ROUTE_URL = MAP_ASSETS.himachal.storyRoute;
const POINTS_URL = MAP_ASSETS.himachal.storyPoints;
const INDIVIDUAL_LADAKH_POINTS_URL = MAP_ASSETS.ladakh.points;
const LADAKH_ROUTE_URL = MAP_ASSETS.ladakh.route;
const LADAKH_STORY_POINTS_URL = MAP_ASSETS.ladakh.storyPoints;
const SHEARING_URL = MAP_ASSETS.himachal.shearing;
const RIVERS_URL = MAP_ASSETS.himachal.rivers;
const TEMPLE_URL = MAP_ASSETS.himachal.temple;
const SANCTUARY_URL = MAP_ASSETS.himachal.sanctuary;
const HIMACHAL_BOUNDARY_URL = MAP_ASSETS.himachal.boundary;
const LADAKH_BOUNDARY_URL = MAP_ASSETS.ladakh.boundary;
const ARUNACHAL_BOUNDARY_URL = MAP_ASSETS.arunachal.boundary;
const ARUNACHAL_ROUTE_URL = MAP_ASSETS.arunachal.route;
const ARUNACHAL_STORY_POINTS_URL = MAP_ASSETS.arunachal.storyPoints;


function utm43ToWgs84(
  easting,
  northing
) {

  const semiMajorAxis = 6378137;
  const eccentricitySquared = 0.00669438;
  const scaleFactor = 0.9996;
  const falseEasting = 500000;
  const falseNorthing = 0;
  const centralMeridian = 75;

  const eccentricityPrimeSquared =
    eccentricitySquared
    / (
      1
      - eccentricitySquared
    );

  const meridionalArc =
    (northing - falseNorthing)
    / scaleFactor;

  const mu =
    meridionalArc
    / (
      semiMajorAxis
      * (
        1
        - eccentricitySquared / 4
        - 3 * eccentricitySquared ** 2 / 64
        - 5 * eccentricitySquared ** 3 / 256
      )
    );

  const eccentricityOne =
    (
      1
      - Math.sqrt(
        1
        - eccentricitySquared
      )
    )
    / (
      1
      + Math.sqrt(
        1
        - eccentricitySquared
      )
    );

  const footpointLatitude =
    mu
    + (
      3 * eccentricityOne / 2
      - 27 * eccentricityOne ** 3 / 32
    )
    * Math.sin(2 * mu)
    + (
      21 * eccentricityOne ** 2 / 16
      - 55 * eccentricityOne ** 4 / 32
    )
    * Math.sin(4 * mu)
    + 151 * eccentricityOne ** 3 / 96
    * Math.sin(6 * mu)
    + 1097 * eccentricityOne ** 4 / 512
    * Math.sin(8 * mu);

  const radiusOfCurvature =
    semiMajorAxis
    / Math.sqrt(
      1
      - eccentricitySquared
      * Math.sin(footpointLatitude) ** 2
    );

  const tangentSquared =
    Math.tan(footpointLatitude) ** 2;

  const curvatureRatio =
    eccentricityPrimeSquared
    * Math.cos(footpointLatitude) ** 2;

  const distanceFromMeridian =
    (easting - falseEasting)
    / (
      radiusOfCurvature
      * scaleFactor
    );

  const latitude =
    footpointLatitude
    - (
      radiusOfCurvature
      * Math.tan(footpointLatitude)
      / semiMajorAxis
    )
    * (
      distanceFromMeridian ** 2 / 2
      - (
        5
        + 3 * tangentSquared
        + 10 * curvatureRatio
        - 4 * curvatureRatio ** 2
        - 9 * eccentricityPrimeSquared
      )
      * distanceFromMeridian ** 4 / 24
      + (
        61
        + 90 * tangentSquared
        + 298 * curvatureRatio
        + 45 * tangentSquared ** 2
        - 252 * eccentricityPrimeSquared
        - 3 * curvatureRatio ** 2
      )
      * distanceFromMeridian ** 6 / 720
    );

  const longitude =
    centralMeridian
    + (
      distanceFromMeridian
      - (
        1
        + 2 * tangentSquared
        + curvatureRatio
      )
      * distanceFromMeridian ** 3 / 6
      + (
        5
        - 2 * curvatureRatio
        + 28 * tangentSquared
        - 3 * curvatureRatio ** 2
        + 8 * eccentricityPrimeSquared
        + 24 * tangentSquared ** 2
      )
      * distanceFromMeridian ** 5 / 120
    )
    / Math.cos(footpointLatitude)
    * 180
    / Math.PI;

  return [
    longitude,
    latitude * 180 / Math.PI
  ];

}


// ============================================================
// ATLAS HOME CAMERA
// ============================================================

const ATLAS_CAMERA = {

  center: [79.2, 24.2],

  zoom: 4.15,

  pitch: 0,

  bearing: 0

};


// ============================================================
// STORY STATE
// ============================================================

let STORY = HIMACHAL_STORY;

let activeDialogues = HIMACHAL_DIALOGUES;

let activeStoryId = 'himachal';

let activeSeasonCycle = SEASON_CYCLES.himachal;

let activeElevationRange = ELEVATION_RANGES.himachal;
let activeStoryConfig = STORY_REGISTRY.himachal;

let atlasMode = true;

let selectedOverviewState = null;

let currentStoryIndex = 0;

let cameraAnimating = false;

let storyReady = false;

let pendingCaseStudy = null;

let scrollLocked = false;

let templeMarker = null;

let sanctuaryLabelMarker = null;

let flockMarker = null;

let routeCoordinates = [];

let ladakhRouteCoordinates = [];

let ladakhRouteDistances = [];

let ladakhRouteLength = 0;

let arunachalRouteCoordinates = [];

let arunachalRouteDistances = [];

let arunachalRouteLength = 0;

let routeDistances = [];

let routeLength = 0;

let routeStartProgress = 0;

let flockProgress = 0;

let flockTravelDirection = 1;

let flockAnimationFrame = null;

let route3dLayer = null;

let route3dVisible = false;

const FLOCK_START_PROGRESS =
  0.003;

let riverAnimationFrame = null;
let journeyInterface = null;
let journeyVisuals = null;
let journeyControls = null;
let miniMapController = null;
let elevationProfileRenderer = null;
let journeyExploreMode = false;
let cameraComposer = null;


const TANDI_RIVER_BOUNDS = [
  76.82,
  32.42,
  77.15,
  32.70
];


function coordinatesTouchBounds(
  coordinates,
  bounds
) {

  if (
    typeof coordinates[0] ===
    'number'
  ) {

    return (
      coordinates[0] >= bounds[0]
      && coordinates[0] <= bounds[2]
      && coordinates[1] >= bounds[1]
      && coordinates[1] <= bounds[3]
    );

  }

  return coordinates.some(
    (child) =>
      coordinatesTouchBounds(
        child,
        bounds
      )
  );

}


function stripRiverElevation(
  coordinates
) {

  if (
    typeof coordinates[0] ===
    'number'
  ) {

    return [
      coordinates[0],
      coordinates[1]
    ];

  }

  return coordinates.map(
    (child) =>
      stripRiverElevation(
        child
      )
  );

}


// ============================================================
// CREATE MAP
// ============================================================

const map = new maplibregl.Map({

  container:
    'india-map',

  style: {

    version: 8,

    sources: {

      satellite: {

        type:
          'raster',

        tiles: [
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        ],

        tileSize:
          256,

        maxzoom:
          17,

        attribution:
          'Esri, Maxar, Earthstar Geographics'
      },


      terrain: {

        type:
          'raster-dem',

        tiles: [
          'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'
        ],

        tileSize:
          256,

        encoding:
          'terrarium',

        maxzoom:
          14

      }

    },


    glyphs:
      'https://fonts.openmaptiles.org/{fontstack}/{range}.pbf',

    layers: [

      {

        id:
          'satellite',

        type:
          'raster',

        source:
          'satellite',

        paint: {

          'raster-saturation':
            -0.18,

          'raster-contrast':
            0.05,

          'raster-brightness-min':
            0.05,

          'raster-brightness-max':
            0.91,

          'raster-fade-duration':
            0

        }

      }

    ]

  },


  center:
    ATLAS_CAMERA.center,

  zoom:
    ATLAS_CAMERA.zoom,

  pitch:
    ATLAS_CAMERA.pitch,

  bearing:
    ATLAS_CAMERA.bearing,

  antialias:
    true,

  fadeDuration:
    0,

  refreshExpiredTiles:
    false,

  maxTileCacheSize:
    512

});

// ============================================================
// MAP LIMITS
// ============================================================

map.setMinZoom(3.5);

map.setMaxZoom(16);

map.setMaxPitch(68);

if (
  typeof map.setPrefetchZoomDelta === 'function'
) {
  map.setPrefetchZoomDelta(2);
}


// ============================================================
// NAVIGATION CONTROL
// ============================================================

map.addControl(

  new maplibregl.NavigationControl(),

  'top-right'

);





const cameraComposerMode = new URLSearchParams(
  window.location.search
).has('composer');

if (cameraComposerMode) {
  cameraComposer = createCameraComposer({
    map,
    chapters: STORY
  });
}


// ============================================================
// ATLAS HOME UI
// ============================================================

const atlasHome =
  document.createElement('section');


atlasHome.id =
  'atlas-home';


atlasHome.innerHTML = `

  <div class="atlas-intro">

    <div class="atlas-kicker">
      An Atlas of Indian Pastoralism
    </div>

    <h1>
      Journeys Through
      <br>
      India's Pastoral Landscapes
    </h1>

    <p>
      Enjoy views of the diverse landscapes and explore how pastoral communities migrate through India, connecting seasonal grazing grounds,
      settlements and ecosystems.
    </p>

    <div class="atlas-instruction">
      Select a case study on the map
    </div>

  </div>

`;


document.body.appendChild(
  atlasHome
);


// ============================================================
// CASE STUDY MARKERS
// ============================================================

const caseStudyMarkers =
  [];


function createCaseStudyMarkers() {

  if (caseStudyMarkers.length) return;


  CASE_STUDIES.forEach(
    (caseStudy) => {

      const marker =
        document.createElement('button');

      marker.style.pointerEvents = 'auto';
      marker.style.zIndex = '40';


      marker.className =
        caseStudy.active
        || caseStudy.overviewOnly
          ? 'case-study-marker active'
          : 'case-study-marker future';


      marker.type =
        'button';


      marker.innerHTML = `

        <span class="case-study-dot"></span>

        <span class="case-study-label">

          <strong>
            ${caseStudy.state}
          </strong>

          <small>
            ${caseStudy.subtitle}
          </small>

        </span>

      `;

      const markerLabel = marker.querySelector(
        '.case-study-label'
      );
      if (caseStudy.labelOffset && markerLabel) {
        markerLabel.style.transform = `translate(${caseStudy.labelOffset[0]}px, ${caseStudy.labelOffset[1]}px)`;
      }


      if (caseStudy.active) {

        marker.setAttribute(
          'aria-label',
          `Explore ${caseStudy.state}`
        );


        marker.addEventListener(
          'click',
          () => {

            enterStateCaseStudy(caseStudy);

          }
        );

      }
      else if (caseStudy.overviewOnly) {
        marker.setAttribute(
          'aria-label',
          `View ${caseStudy.state} boundary`
        );
        marker.addEventListener(
          'click',
          () => enterStateCaseStudy(caseStudy)
        );
      }
      else {

        marker.disabled =
          true;

      }



      const mapMarker =
        new maplibregl.Marker({

          element:
            marker,

          anchor:
            'left'

        })

          .setLngLat(
            caseStudy.markerCenter || caseStudy.center
          )

          .addTo(
            map
          );


      caseStudyMarkers.push(
        mapMarker
      );

    }
  );

}


// ============================================================
// STORY PANEL
// ============================================================

const storyPanel =
  document.createElement('section');


storyPanel.id =
  'story-panel';


storyPanel.classList.add(
  'hidden'
);


  storyPanel.innerHTML = `

  <div class="story-panel-inner">

    <section id="story-dialogue" hidden>
      <div class="story-dialogue-label">Voice from the route</div>
      <blockquote id="story-dialogue-quote"></blockquote>
      <div id="story-dialogue-attribution"></div>
      <button id="story-dialogue-toggle" type="button">Read conversation</button>
      <div id="story-dialogue-expanded" hidden></div>
    </section>

    <p id="story-text"></p>

    <div id="story-media"></div>

    <p id="story-detail"></p>

    <div id="story-scroll-hint">
      Scroll to continue
    </div>

  </div>

`;


document.body.appendChild(
  storyPanel
);

const chapterIdentity = document.createElement('header');
chapterIdentity.id = 'chapter-identity';
chapterIdentity.className = 'hidden';
chapterIdentity.innerHTML = `
  <h1 id="story-title"></h1>
  <div id="story-eyebrow"></div>
  <div id="story-location"></div>
`;
document.body.appendChild(chapterIdentity);


// ============================================================
// STORY IMAGE VIEWER
// ============================================================

const imageViewer =
  document.createElement('div');


imageViewer.id =
  'image-viewer';


imageViewer.setAttribute(
  'aria-hidden',
  'true'
);


imageViewer.innerHTML = `

  <div class="image-viewer-backdrop"></div>

  <div
    class="image-viewer-dialog"
    role="dialog"
    aria-modal="true"
    aria-label="Expanded story images"
  >

    <button
      class="image-viewer-close"
      type="button"
      aria-label="Close image viewer"
    >
      ×
    </button>

    <div class="image-viewer-heading">
      <span id="image-viewer-location"></span>
      <span id="image-viewer-count"></span>
    </div>

    <div class="image-viewer-stage">

      <button
        class="image-viewer-arrow image-viewer-previous"
        type="button"
        aria-label="Previous image"
      >
        ‹
      </button>

      <img
        id="image-viewer-image"
        alt=""
      >

      <button
        class="image-viewer-arrow image-viewer-next"
        type="button"
        aria-label="Next image"
      >
        ›
      </button>

    </div>

    <div id="image-viewer-credit"></div>

    <div
      class="image-viewer-dots"
      aria-label="Image selection"
    ></div>

  </div>

`;


document.body.appendChild(
  imageViewer
);


const imageViewerImage =
  imageViewer.querySelector(
    '#image-viewer-image'
  );


const imageViewerLocation =
  imageViewer.querySelector(
    '#image-viewer-location'
  );


const imageViewerCount =
  imageViewer.querySelector(
    '#image-viewer-count'
  );

const imageViewerCredit =
  imageViewer.querySelector(
    '#image-viewer-credit'
  );


const imageViewerDots =
  imageViewer.querySelector(
    '.image-viewer-dots'
  );


const imageViewerClose =
  imageViewer.querySelector(
    '.image-viewer-close'
  );


const imageViewerPrevious =
  imageViewer.querySelector(
    '.image-viewer-previous'
  );


const imageViewerNext =
  imageViewer.querySelector(
    '.image-viewer-next'
  );


let imageViewerImages = [];
let imageViewerIndex = 0;
let imageViewerTouchStartX = 0;

function getImageCredit(src) {
  const filename = decodeURIComponent(src.split('/').pop() || '');
  const credits = [
    ['7A_Darcha_Adith', 'Adith Gopala Krishna'],
    ['Adith_Gopala_Krishna', 'Adith Gopala Krishna'],
    ['Adith', 'Adith'],
    ['Atrijit_Das', 'Atrijit Das'],
    ['Vidur_Datt', 'Vidur Datt'],
    ['Hashmat Singh', 'Hashmat Singh']
  ];
  const match = credits.find(([token]) => filename.includes(token));
  return match?.[1] || '';
}


function renderImageViewerImage(
  direction = 0
) {

  const image =
    imageViewerImages[
      imageViewerIndex
    ];

  imageViewerImage.classList.remove(
    'image-viewer-image-next',
    'image-viewer-image-previous'
  );

  if (direction !== 0) {
    // Restart the entrance animation when moving between images.
    void imageViewerImage.offsetWidth;

    imageViewerImage.classList.add(
      direction > 0
        ? 'image-viewer-image-next'
        : 'image-viewer-image-previous'
    );
  }

  imageViewerImage.src =
    image.src;

  imageViewerImage.alt =
    image.alt;

  imageViewerCount.textContent =
    `${String(imageViewerIndex + 1).padStart(2, '0')} / ${String(imageViewerImages.length).padStart(2, '0')}`;

  imageViewerCredit.textContent =
    `Picture Credits: ${image.credit || '—'}`;

  imageViewerDots.innerHTML =
    imageViewerImages.map(
      (item, index) => `
        <button
          class="image-viewer-dot${index === imageViewerIndex ? ' active' : ''}"
          type="button"
          aria-label="Show image ${index + 1}"
          aria-current="${index === imageViewerIndex}"
          data-image-index="${index}"
        ></button>
      `
    ).join('');

  imageViewerDots.querySelectorAll(
    '.image-viewer-dot'
  ).forEach(
    (dot) => {
      dot.addEventListener(
        'click',
        () => {
          imageViewerIndex = Number(
            dot.dataset.imageIndex
          );

          renderImageViewerImage();
        }
      );
    }
  );

  imageViewerPrevious.hidden =
    imageViewerImages.length < 2;

  imageViewerNext.hidden =
    imageViewerImages.length < 2;

  imageViewerDots.hidden =
    imageViewerImages.length < 2;

}


function openImageViewer(
  images,
  index
) {

  imageViewerImages =
    images;

  imageViewerIndex =
    index;

  imageViewerLocation.textContent =
    STORY[currentStoryIndex].location;

  renderImageViewerImage();

  imageViewer.classList.add(
    'visible'
  );

  imageViewer.setAttribute(
    'aria-hidden',
    'false'
  );

  document.body.classList.add(
    'image-viewer-open'
  );

  imageViewerClose.focus();

}


function closeImageViewer() {

  imageViewer.classList.remove(
    'visible'
  );

  imageViewer.setAttribute(
    'aria-hidden',
    'true'
  );

  document.body.classList.remove(
    'image-viewer-open'
  );

}


function moveImageViewer(
  direction
) {

  if (
    imageViewerImages.length < 2
  ) {
    return;
  }

  imageViewerIndex = (
    imageViewerIndex + direction + imageViewerImages.length
  ) % imageViewerImages.length;

  renderImageViewerImage(
    direction
  );

}


imageViewerClose.addEventListener(
  'click',
  closeImageViewer
);


imageViewer.querySelector(
  '.image-viewer-backdrop'
).addEventListener(
  'click',
  closeImageViewer
);


imageViewerPrevious.addEventListener(
  'click',
  () => moveImageViewer(-1)
);


imageViewerNext.addEventListener(
  'click',
  () => moveImageViewer(1)
);


imageViewer.addEventListener(
  'keydown',
  (event) => {
    if (event.key === 'Escape') {
      closeImageViewer();
    }

    if (event.key === 'ArrowLeft') {
      moveImageViewer(-1);
    }

    if (event.key === 'ArrowRight') {
      moveImageViewer(1);
    }
  }
);


imageViewer.addEventListener(
  'touchstart',
  (event) => {
    imageViewerTouchStartX =
      event.changedTouches[0].clientX;
  },
  {
    passive: true
  }
);


imageViewer.addEventListener(
  'touchend',
  (event) => {
    const distance =
      event.changedTouches[0].clientX
      - imageViewerTouchStartX;

    if (Math.abs(distance) > 45) {
      moveImageViewer(
        distance < 0 ? 1 : -1
      );
    }
  },
  {
    passive: true
  }
);


function bindStoryImages(
  chapter
) {

  const imageSources = chapter.gallery || [
    chapter.image,
    chapter.secondImage
  ];
  const images = imageSources.filter(Boolean).map(
    (src, index) => ({
      src,
      alt: `${chapter.location} image ${index + 1}`,
      credit: getImageCredit(src)
    })
  );

  mediaElement.querySelectorAll(
    '.story-image'
  ).forEach(
    (image, index) => {
      image.setAttribute(
        'role',
        'button'
      );

      image.setAttribute(
        'tabindex',
        '0'
      );

      const open = () => openImageViewer(
        images,
        index
      );

      image.addEventListener(
        'click',
        open
      );

      image.addEventListener(
        'keydown',
        (event) => {
          if (
            event.key === 'Enter'
            || event.key === ' '
          ) {
            event.preventDefault();
            open();
          }
        }
      );
    }
  );

}


// ============================================================
// LEGEND
// ============================================================

const legend =
  document.createElement('aside');


legend.id =
  'map-legend';


const LEGEND_ITEM = (icon, label) => `
  <div class="legend-item">
    ${icon}
    <span>${label}</span>
  </div>
`;

const LEGENDS = {
  himachal: `
    <div class="legend-heading">Legend</div>
    ${LEGEND_ITEM('<span class="legend-home">△</span>', 'Home Village')}
    ${LEGEND_ITEM('<span class="legend-circle legend-white">●</span>', 'Halt Locations')}
    ${LEGEND_ITEM('<span class="legend-circle legend-orange">●</span>', 'Summer Grazing Grounds')}
    ${LEGEND_ITEM('<span class="legend-circle legend-blue">●</span>', 'Winter Grazing Grounds')}
    ${LEGEND_ITEM('<span class="legend-route legend-route-orange"></span>', 'Summer Migratory Route')}
    ${LEGEND_ITEM('<span class="legend-route legend-route-blue"></span>', 'Winter Migratory Route')}
    ${LEGEND_ITEM('<span class="legend-protected"></span>', 'Kugti Wildlife Sanctuary')}
  `,
  ladakh: `
    <div class="legend-heading">Legend</div>
    ${LEGEND_ITEM('<span class="legend-home">△</span>', 'Home Village')}
    ${LEGEND_ITEM('<span class="legend-circle legend-white">●</span>', 'Halt Locations')}
    ${LEGEND_ITEM('<span class="legend-route legend-route-orange"></span>', 'Summer Migratory Routes')}
  `,
  arunachal: `
    <div class="legend-heading">Legend</div>
    ${LEGEND_ITEM('<span class="legend-home">△</span>', 'Home Village')}
    ${LEGEND_ITEM('<span class="legend-circle legend-white">●</span>', 'Halt Locations')}
    ${LEGEND_ITEM('<span class="legend-route legend-route-orange"></span>', 'Summer Migratory Routes')}
  `
};

function renderLegend(storyId = activeStoryId) {
  legend.innerHTML = LEGENDS[storyId] || LEGENDS.himachal;
}

renderLegend();


document.body.appendChild(
  legend
);

journeyInterface = document.createElement('div');
journeyInterface.id = 'journey-interface';
journeyInterface.innerHTML = `
  <section class="mini-map-panel" aria-label="Route map" hidden>
    <div id="mini-map" aria-label="Mini-map showing the active journey"></div>
    <div class="elevation-heading"><span>Elevation profile</span></div>
    <svg id="elevation-profile" viewBox="0 0 320 90" role="img" aria-label="Elevation profile"></svg>
  </section>
  <nav id="journey-controls" class="map-toolbox" aria-label="Map controls and scale"></nav>
`;
document.body.appendChild(journeyInterface);

journeyVisuals = journeyInterface.querySelector('.mini-map-panel');

const journeyControlsContainer =
  journeyInterface.querySelector('#journey-controls');

function activeJourneyStartIndex() {
  const startId = activeStoryConfig?.miniMap?.journeyStartChapterId;
  return STORY.findIndex((chapter) => chapter.id === startId);
}

function journeyDataAvailable() {
  const miniMapAvailable = Boolean(
    activeStoryConfig?.miniMap?.enabled
    && Object.values(activeStoryConfig.miniMap.routes || {}).some(
      (route) => Boolean(route?.url)
    )
  );
  const profileAvailable = Boolean(
    activeStoryConfig?.elevationProfile?.enabled
    && activeStoryConfig.elevationProfile.data
  );
  return { miniMapAvailable, profileAvailable };
}

function currentJourneyVisible() {
  const startIndex = activeJourneyStartIndex();
  const chapter = STORY[currentStoryIndex];
  return !atlasMode
    && startIndex >= 0
    && currentStoryIndex >= startIndex
    && chapter?.id !== activeStoryId;
}

function chapterLocationsForStory() {
  return STORY
    .map((chapter) => ({
      chapterId: chapter.id,
      coordinate: chapter.miniMapCoordinate || chapter.routeStop
    }))
    .filter((location) => Array.isArray(location.coordinate));
}

function miniMapConfigForStory() {
  return {
    ...(activeStoryConfig.miniMap || {}),
    locations: chapterLocationsForStory(),
    locationsUrl: MAP_ASSETS[activeStoryId]?.storyPoints
  };
}

function activeJourneyRouteId(chapter = STORY[currentStoryIndex]) {
  const routes = activeStoryConfig?.miniMap?.routes || {};
  if (chapter?.migrationPhase === 'autumn-return' && routes.return) return 'return';
  if (getChapterSeason(chapter) === 'winter' && routes.winter) return 'winter';
  if (routes.summer && getChapterSeason(chapter) === 'summer') return 'summer';
  return activeStoryConfig?.miniMap?.defaultRoute || Object.keys(routes)[0];
}

function updateJourneyPosition() {
  if (!currentJourneyVisible()) return;
  const chapter = STORY[currentStoryIndex];
  const routeId = activeJourneyRouteId(chapter);
  const progress = Number.isFinite(flockProgress)
    ? flockProgress
    : getStoryRouteProgress(chapter);
  const coordinate = Number.isFinite(progress)
    ? activeStoryId === 'ladakh'
      ? getLadakhRouteCoordinate(progress)
      : activeStoryId === 'arunachal'
        ? getArunachalRouteCoordinate(progress)
        : getRouteCoordinate(progress)
    : null;
  miniMapController?.setJourneyState({
    chapter,
    routeId,
    progress,
    coordinate
  });
}

function restartActiveJourney() {
  if (atlasMode || cameraAnimating) return;
  const startIndex = activeJourneyStartIndex();
  if (startIndex >= 0 && currentStoryIndex !== startIndex) {
    goToChapter(startIndex);
  }
}

journeyControls = createJourneyControls({
  container: journeyControlsContainer,
  informationContent: 'Esri, Maxar, Earthstar Geographics | MapLibre',
  onLegendToggle: (event) => {
    const open = !legend.classList.contains('visible');
    legend.classList.toggle('visible', open);
    event.currentTarget.setAttribute('aria-expanded', String(open));
    journeyControls.setLegendExpanded(open);
  },
  onZoomIn: () => map.zoomIn({ duration: 500 }),
  onZoomOut: () => map.zoomOut({ duration: 500 }),
  onNorth: () => map.easeTo({ bearing: 0, duration: 700 }),
  onInformation: () => {
    const panel = journeyControlsContainer.querySelector('[data-journey-control="information-panel"]');
    journeyControls.setInformationOpen(panel?.hidden !== false);
  },
  onPrevious: () => {
    if (!atlasMode && !cameraAnimating) {
      goToChapter(Math.max(activeJourneyStartIndex(), currentStoryIndex - 1));
    }
  },
  onNext: () => {
    if (!atlasMode && !cameraAnimating) {
      goToChapter(Math.min(STORY.length - 1, currentStoryIndex + 1));
    }
  },
  onMenuExplore: () => {
    journeyExploreMode = !journeyExploreMode;
    journeyExploreMode ? enableMapInteraction() : disableMapInteraction();
    document.body.classList.toggle('exploration-mode', journeyExploreMode);
    const exploreButton = journeyInterface.querySelector('[data-menu-action="explore"]');
    if (exploreButton) {
      exploreButton.textContent = journeyExploreMode ? 'Return to guided' : 'Explore map';
    }
  },
  onMenuHome: () => returnToAtlas(),
  onMenuRestart: restartActiveJourney
});

miniMapController = createMiniMap(
  journeyInterface.querySelector('#mini-map'),
  {
    mapConfig: miniMapConfigForStory(),
    onChapterSelect: (chapterId) => {
      const index = STORY.findIndex((chapter) => chapter.id === chapterId);
      if (index >= 0) goToChapter(index);
    }
  }
);

elevationProfileRenderer = createElevationProfile(
  journeyInterface.querySelector('#elevation-profile'),
  { profile: activeStoryConfig.elevationProfile?.data }
);

journeyControls.setControlAvailability('information', true);
journeyControls.setControlAvailability('menu', true);
journeyControls.setInformationOpen(false);
journeyControls.setNorthArrow({
  src: '/data/images/Map Scale Control.svg',
  alt: 'North arrow'
});
updateJourneyInterface();
updateJourneyScale();



// ============================================================
// STORY ELEMENTS
// ============================================================

const eyebrowElement =
  document.querySelector(
    '#story-eyebrow'
  );


const titleElement =
  document.querySelector(
    '#story-title'
  );


const locationElement =
  document.querySelector(
    '#story-location'
  );


function getChapterSeason(chapter) {
  if (chapter?.season) {
    return chapter.season;
  }

  if (
    chapter?.migrationPhase === 'autumn-return'
  ) {
    return [
      'hadsar-autumn',
      'gadderan-belt'
    ].includes(chapter.id)
      ? 'summer'
      : 'winter';
  }

  if (
    activeStoryId === 'himachal'
    && chapter?.id !== 'himachal'
    && chapter?.id !== 'full-route'
  ) {
    return 'summer';
  }

  return null;
}

function updateJourneyInterface() {
  const availability = journeyDataAvailable();
  const journeyVisible = currentJourneyVisible();
  const showMiniMap = journeyVisible && availability.miniMapAvailable;
  const showProfile = journeyVisible && availability.profileAvailable;
  const showJourneyUI = showMiniMap || showProfile;
  if (journeyVisuals) journeyVisuals.hidden = !showJourneyUI;
  journeyInterface.querySelector('#mini-map').hidden = !showMiniMap;
  journeyInterface.querySelector('#elevation-profile').hidden = !showProfile;
  journeyControls?.setVisible(showJourneyUI);

  if (journeyVisible) updateMapVisibility();

  if (showProfile) {
    const chapter = STORY[currentStoryIndex];
    const profileData = activeStoryConfig.elevationProfile?.data;
    const seasonalDataset = chapter?.migrationPhase === 'autumn-return'
      || getChapterSeason(chapter) === 'winter'
      ? 'winter'
      : 'summer';
    const datasetId = profileData?.datasets?.[seasonalDataset]
      ? seasonalDataset
      : profileData?.defaultDataset;
    elevationProfileRenderer?.setJourneyState({ chapter, datasetId });
  }

  if (showJourneyUI) updateJourneyPosition();
}

function haversineDistance(first, second) {
  const earthRadius = 6371008.8;
  const radians = (value) => value * Math.PI / 180;
  const latitudeDelta = radians(second.lat - first.lat);
  const longitudeDelta = radians(second.lng - first.lng);
  const firstLatitude = radians(first.lat);
  const secondLatitude = radians(second.lat);
  const value = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(firstLatitude) * Math.cos(secondLatitude)
    * Math.sin(longitudeDelta / 2) ** 2;
  return earthRadius * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function readableScaleDistance(distance) {
  const exponent = 10 ** Math.floor(Math.log10(Math.max(1, distance)));
  const normalized = distance / exponent;
  const step = normalized >= 5 ? 5 : normalized >= 2 ? 2 : 1;
  return step * exponent;
}

function formatScaleDistance(distance) {
  return distance >= 1000
    ? `${distance / 1000 >= 10 ? Math.round(distance / 1000) : (distance / 1000).toFixed(1)} km`
    : `${Math.round(distance)} m`;
}

function updateJourneyScale() {
  if (!map.loaded()) return;
  const bounds = map.getContainer().getBoundingClientRect();
  const sampleWidth = 160;
  const sampleY = bounds.height * 0.68;
  const sampleX = Math.max(20, bounds.width / 2 - sampleWidth / 2);
  const first = map.unproject([sampleX, sampleY]);
  const second = map.unproject([sampleX + sampleWidth, sampleY]);
  const visibleDistance = haversineDistance(first, second);
  const displayedDistance = readableScaleDistance(visibleDistance);
  const lineWidth = Math.max(
    72,
    Math.min(sampleWidth, sampleWidth * displayedDistance / visibleDistance)
  );
  journeyControls?.setScaleContent({
    label: formatScaleDistance(displayedDistance),
    width: lineWidth
  });
  journeyControls?.setNorthArrow({
    src: '/data/images/Map Scale Control.svg',
    alt: 'North arrow',
    rotation: map.getBearing()
  });
}

map.on('load', updateJourneyScale);
map.on('move', updateJourneyScale);
map.on('resize', updateJourneyScale);
map.on('zoom', updateJourneyScale);
map.on('pitch', updateJourneyScale);
map.on('rotate', updateJourneyScale);


const dialogueElement =
  document.querySelector(
    '#story-dialogue'
  );


const dialogueQuoteElement =
  document.querySelector(
    '#story-dialogue-quote'
  );


const dialogueAttributionElement =
  document.querySelector(
    '#story-dialogue-attribution'
  );


const dialogueToggle =
  document.querySelector(
    '#story-dialogue-toggle'
  );


const dialogueExpandedElement =
  document.querySelector(
    '#story-dialogue-expanded'
  );


const textElement =
  document.querySelector(
    '#story-text'
  );


const detailElement =
  document.querySelector(
    '#story-detail'
  );


const mediaElement =
  document.querySelector(
    '#story-media'
  );


const progressStops = [];


function updateProgressStopsForStory() {
  progressStops.forEach(
    (stop, index) => {
      const chapter = STORY[index];
      stop.hidden = !chapter;
      if (chapter) {
        stop.setAttribute(
          'aria-label',
          `Go to ${chapter.location}`
        );
        stop.querySelector('span').textContent =
          String(index + 1).padStart(2, '0');
        const season = getChapterSeason(chapter);
        stop.dataset.season = season || '';
        stop.style.setProperty(
          '--stop-season-color',
          SEASON_COLORS[season] || '#171a15'
        );
      }
    }
  );
}


const scrollHint =
  document.querySelector(
    '#story-scroll-hint'
  );


const storyPanelInner =
  storyPanel.querySelector(
    '.story-panel-inner'
  );


dialogueToggle.addEventListener(
  'click',
  () => {
    const expanded =
      !dialogueExpandedElement.hidden;
    dialogueExpandedElement.hidden = expanded;
    dialogueToggle.textContent = expanded
      ? 'Read conversation'
      : 'Close conversation';
  }
);


// ============================================================
// STORY PANEL UPDATE
// ============================================================

function updateStoryPanel() {

  const chapter =
    STORY[
      currentStoryIndex
    ];

  storyPanel.classList.add(
    'changing'
  );


  setTimeout(
    () => {

      eyebrowElement.textContent =
        chapter.eyebrow || '';


      titleElement.textContent =
        chapter.title || '';


      locationElement.textContent =
        chapter.location || '';


      const dialogue =
        activeDialogues[chapter.id];

      dialogueElement.hidden = !dialogue;
      dialogueExpandedElement.hidden = true;
      dialogueToggle.textContent = 'Read conversation';

      if (dialogue) {
        dialogueQuoteElement.textContent =
          `“${dialogue.quote}”`;
        dialogueAttributionElement.textContent =
          `${dialogue.speaker} · ${dialogue.role}`;
        dialogueExpandedElement.textContent =
          dialogue.conversation.join('\n\n');
      }
      else {
        dialogueQuoteElement.textContent = '';
        dialogueAttributionElement.textContent = '';
        dialogueExpandedElement.textContent = '';
      }


      textElement.textContent =
        chapter.text || '';


      detailElement.textContent =
        chapter.detail || '';


      // ======================================================
      // IMAGES
      // ======================================================

      mediaElement.innerHTML =
        '';


      if (
        chapter.image
      ) {

        const image =
          document.createElement(
            'img'
          );


        image.src =
          chapter.image;


        image.alt =
          chapter.location;


        image.className =
          'story-image';


        mediaElement.appendChild(
          image
        );

      }


      if (
        chapter.secondImage
      ) {

        const image =
          document.createElement(
            'img'
          );


        image.src =
          chapter.secondImage;


        image.alt =
          chapter.location;


        image.className =
          'story-image story-image-secondary';


        mediaElement.appendChild(
          image
        );

      }


      bindStoryImages(
        chapter
      );


      // ======================================================
      // HINT
      // ======================================================

      if (
        currentStoryIndex ===
        STORY.length - 1
      ) {

        scrollHint.textContent =
          'The complete summer route';

      }

      else {

        scrollHint.textContent =
          'Scroll to continue';

      }

      updateJourneyInterface();


      storyPanel.classList.remove(
        'changing'
      );

    },
    170
  );

}


progressStops.forEach(
  (stop) => {
    stop.addEventListener(
      'click',
      () => {
        goToChapter(
          Number(
            stop.dataset.storyIndex
          )
        );
      }
    );
  }
);


// ============================================================
// ROUTE PROGRESS
// ============================================================

function getSeasonRouteColor(
  season = 'summer'
) {
  return SEASON_COLORS[season]
    || SEASON_COLORS.summer;
}

function createRouteProgressGradient(
  stops
) {
  const gradient = [
    'interpolate',
    ['linear'],
    ['line-progress']
  ];
  let previousInput = -Infinity;

  stops.forEach(([input, color]) => {
    if (
      Number.isFinite(input)
      && input > previousInput
    ) {
      gradient.push(input, color);
      previousInput = input;
    }
  });

  return gradient;
}

function setRouteProgressPaint(
  progress,
  season = 'summer',
  fullOverview = false
) {

  if (!Number.isFinite(progress)) return;

  const routeColor =
    getSeasonRouteColor(season);

  const startProgress = Math.max(
    0,
    Math.min(1, routeStartProgress)
  );
  const visibleProgress =
    Math.max(
      startProgress,
      Math.min(1, progress)
    );

  if (
    visibleProgress <= startProgress
  ) {
    const gradient = createRouteProgressGradient([
      [0, 'rgba(91, 76, 56, 0)'],
      [1, 'rgba(91, 76, 56, 0)']
    ]);
    map.setPaintProperty(
      'migration-route',
      'line-gradient',
      gradient
    );

    if (map.getLayer('migration-route-highlight')) {
      map.setPaintProperty(
        'migration-route-highlight',
        'line-gradient',
        gradient
      );
    }

    return;
  }

  const edge = Math.min(
    0.999,
    visibleProgress + 0.001
  );
  const deolProgress = getRouteProgressForCoordinate(
    STORY.find((chapter) => chapter.id === 'gadderan-belt')?.routeStop
  );

  const gradient = createRouteProgressGradient(
    visibleProgress >= 0.999
      && fullOverview
      && activeStoryId === 'himachal'
      && Number.isFinite(deolProgress)
      ? [
          [0, getSeasonRouteColor('winter')],
          [deolProgress, getSeasonRouteColor('winter')],
          [Math.min(1, deolProgress + 0.001), getSeasonRouteColor('summer')],
          [1, getSeasonRouteColor('summer')]
        ]
      : visibleProgress >= 0.999 && fullOverview
      ? [
          [0, routeColor],
          [1, routeColor]
        ]
      : visibleProgress >= 0.999
      ? [
          [0, 'rgba(91, 76, 56, 0)'],
          [startProgress, 'rgba(91, 76, 56, 0)'],
          [visibleProgress, routeColor],
          [1, routeColor]
        ]
      : [
          [0, 'rgba(91, 76, 56, 0)'],
          [startProgress, 'rgba(91, 76, 56, 0)'],
          [visibleProgress, routeColor],
          [edge, 'rgba(91, 76, 56, 0)'],
          [1, 'rgba(91, 76, 56, 0)']
        ]
  );

  map.setPaintProperty(
    'migration-route',
    'line-gradient',
    gradient
  );

  if (
    map.getLayer(
      'migration-route-highlight'
    )
  ) {

    map.setPaintProperty(
      'migration-route-highlight',
      'line-gradient',
      gradient
    );

  }


  if (
    route3dLayer
  ) {
    route3dLayer.setProgress(
      progress
    );
  }

}

function setAutumnRouteProgressPaint(
  progress,
  season = 'transit'
) {

  if (!map.getLayer('migration-route')) {
    return;
  }

  if (!Number.isFinite(progress)) {
    return;
  }

  const p = Math.max(0, Math.min(1, progress));
  const summerColor = getSeasonRouteColor('summer');
  const winterColor = getSeasonRouteColor('winter');
  const deolChapter = STORY.find(
    (chapter) => chapter.id === 'gadderan-belt'
  );
  const deolProgress = Number.isFinite(
    deolChapter?.routeStop
      ? getRouteProgressForCoordinate(deolChapter.routeStop)
      : null
  )
    ? getRouteProgressForCoordinate(deolChapter.routeStop)
    : routeStartProgress;
  const leadingEdge = Math.max(0, p - 0.001);
  const trailingEdge = Math.min(1, deolProgress + 0.001);

  // Keep the gradient stops strictly increasing.
  const gradient = createRouteProgressGradient(
    p <= 0
      ? [
          [0, winterColor],
          [deolProgress, winterColor],
          [trailingEdge, summerColor],
          [1, summerColor]
        ]
      : p >= deolProgress
        ? [
            [0, 'rgba(91, 76, 56, 0)'],
            [leadingEdge, 'rgba(91, 76, 56, 0)'],
            [p, summerColor],
            [1, summerColor]
          ]
        : [
            [0, 'rgba(91, 76, 56, 0)'],
            [leadingEdge, 'rgba(91, 76, 56, 0)'],
            [p, winterColor],
            [deolProgress, winterColor],
            [trailingEdge, summerColor],
            [1, summerColor]
        ]
  );

  map.setPaintProperty(
    'migration-route',
    'line-gradient',
    gradient
  );

  if (map.getLayer('migration-route-highlight')) {

    map.setPaintProperty(
      'migration-route-highlight',
      'line-gradient',
      gradient
    );

  }
}

function setHimachalEndpointConnector(chapterId) {
  const layerId = 'migration-route-endpoint-connectors';
  if (!map.getLayer(layerId)) return;

  const visible = ['ambota', 'ispur'].includes(chapterId);
  map.setFilter(
    layerId,
    visible
      ? ['==', ['get', 'chapterId'], chapterId]
      : ['==', ['get', 'chapterId'], '__hidden__']
  );
  map.setLayoutProperty(
    layerId,
    'visibility',
    visible ? 'visible' : 'none'
  );
}

function updateRouteProgress(
  progress,
  options = {}
) {

  if (
    !map.getLayer(
      'migration-route'
    )
  ) {

    return;

  }


  const p =
    Math.max(
      0,
      Math.min(
        1,
        progress
      )
    );

  if (
    flockAnimationFrame
  ) {

    cancelAnimationFrame(flockAnimationFrame);
    flockAnimationFrame = null;

  }

  const startProgress = flockProgress;
  const routePaintTarget = Number.isFinite(options.routeLineProgress)
    ? options.routeLineProgress
    : p;
  const isAutumnReturn =
  options.migrationPhase === 'autumn-return';
  flockTravelDirection = isAutumnReturn ? -1 : 1;
  const season =
    options.season || 'summer';

  if (
    options.animate !== false
    && Math.abs(p - startProgress) > 0.01
  ) {

    const startedAt = performance.now();
    const baseDuration = options.duration
      || Math.abs(p - startProgress) * 2600;
    const duration = Math.max(1, baseDuration);

    const animateFlock = (now) => {
      if (
        activeStoryId === 'himachal'
        && STORY[currentStoryIndex]?.id === 'full-route'
      ) {
        flockAnimationFrame = null;
        return;
      }

      const elapsed = Math.min(1, (now - startedAt) / duration);
      const eased = elapsed * elapsed * elapsed
        * (elapsed * (elapsed * 6 - 15) + 10);
      const value = startProgress + (p - startProgress) * eased;
      const routeValue = startProgress
        + (routePaintTarget - startProgress) * eased;

      if (isAutumnReturn) {
  setAutumnRouteProgressPaint(routeValue, season);
} else {
  setRouteProgressPaint(routeValue, season);
}

flockProgress = value;
updateFlockPosition(value);
updateJourneyPosition();

      if (elapsed < 1) {
        flockAnimationFrame = requestAnimationFrame(animateFlock);
      }
      else {
        flockAnimationFrame = null;
      }
    };

    flockAnimationFrame = requestAnimationFrame(animateFlock);
    return;

  }


  if (
    isAutumnReturn
  ) {
    setAutumnRouteProgressPaint(
      routePaintTarget,
      season
    );
    flockProgress = p;
    updateFlockPosition(p);
    updateJourneyPosition();
    return;
  }


  setRouteProgressPaint(
    routePaintTarget,
    season
  );

  flockProgress = p;
  updateFlockPosition(p);
  updateJourneyPosition();

  if (
    route3dLayer
  ) {
    route3dLayer.setProgress(
      p
    );
  }

}


function getRouteCoordinate(
  progress
) {

  if (
    routeCoordinates.length < 2
    || routeLength === 0
  ) {

    return null;

  }

  const targetDistance = Math.max(
    0,
    Math.min(1, progress)
  ) * routeLength;

  let segment = 1;

  while (
    segment < routeDistances.length - 1
    && routeDistances[segment] < targetDistance
  ) {

    segment += 1;

  }

  const previousDistance = routeDistances[segment - 1];
  const segmentDistance = routeDistances[segment] - previousDistance;
  const ratio = segmentDistance === 0
    ? 0
    : (targetDistance - previousDistance) / segmentDistance;
  const previous = routeCoordinates[segment - 1];
  const current = routeCoordinates[segment];

  return [
    previous[0] + (current[0] - previous[0]) * ratio,
    previous[1] + (current[1] - previous[1]) * ratio
  ];

}


function getRouteProgressForCoordinate(
  coordinate,
  minProgress = 0,
  maxProgress = 1
) {

  if (
    routeCoordinates.length < 2
    || routeLength === 0
    || !coordinate
  ) {

    return null;

  }

  let closestDistance = Infinity;
  let closestProgress = 0;

  for (
    let index = 1;
    index < routeCoordinates.length;
    index += 1
  ) {

    const segmentStartProgress =
  routeDistances[index - 1] / routeLength;

const segmentEndProgress =
  routeDistances[index] / routeLength;

if (
  segmentEndProgress < minProgress ||
  segmentStartProgress > maxProgress
) {
  continue;
}

    const start = routeCoordinates[index - 1];
    const end = routeCoordinates[index];
    const latitudeScale = Math.cos(coordinate[1] * Math.PI / 180);
    const segmentX = (end[0] - start[0]) * latitudeScale;
    const segmentY = end[1] - start[1];
    const pointX = (coordinate[0] - start[0]) * latitudeScale;
    const pointY = coordinate[1] - start[1];
    const segmentLengthSquared = segmentX * segmentX + segmentY * segmentY;
    const ratio = segmentLengthSquared === 0
      ? 0
      : Math.max(
          0,
          Math.min(
            1,
            (pointX * segmentX + pointY * segmentY) / segmentLengthSquared
          )
        );
    const distanceX = pointX - segmentX * ratio;
    const distanceY = pointY - segmentY * ratio;
    const distance = distanceX * distanceX + distanceY * distanceY;

    if (
      distance < closestDistance
    ) {

      closestDistance = distance;
      closestProgress = (
        routeDistances[index - 1]
        + (routeDistances[index] - routeDistances[index - 1]) * ratio
      ) / routeLength;

    }

  }

  return closestProgress;

}


function inspectRouteProgress(coordinate) {

  if (!Array.isArray(coordinate) || coordinate.length !== 2) {
    console.warn('Invalid coordinate:', coordinate);
    return;
  }

  const matches = [];

  for (let i = 0; i < routeCoordinates.length; i++) {

    const point = routeCoordinates[i];

    const distance = Math.hypot(
      (point[0] - coordinate[0]) *
        Math.cos(coordinate[1] * Math.PI / 180),
      point[1] - coordinate[1]
    );

    matches.push({
      index: i,
      progress: routeDistances[i] / routeLength,
      distance
    });
  }

  matches.sort((a, b) => a.distance - b.distance);

  console.table(matches.slice(0, 15));
}


function getStoryRouteProgress(chapter) {

  // Summer overview uses exactly the same position as Darcha.
  if (chapter.id === 'full-route') {
    return Number.isFinite(chapter.routeProgress)
      ? chapter.routeProgress
      : null;
  }

  const coordinate = chapter.routeStop;

  const hasValidCoordinate =
    Array.isArray(coordinate) &&
    coordinate.length === 2 &&
    coordinate.every(Number.isFinite);

  const calculatedProgress = hasValidCoordinate
    ? getRouteProgressForCoordinate(
        coordinate,
        chapter.routeProgressMin ?? 0,
        chapter.routeProgressMax ?? 1
      )
    : null;

  if (Number.isFinite(calculatedProgress)) {
    return Math.max(0, Math.min(1, calculatedProgress));
  }

  if (Number.isFinite(chapter.routeProgress)) {
    return Math.max(0, Math.min(1, chapter.routeProgress));
  }

  console.warn(
    'No valid route progress for chapter:',
    chapter.id
  );

  return null;
}
window.inspectRouteProgress = inspectRouteProgress;


function updateFlockPosition(
  progress
) {

  const routeCoordinatesAvailable = routeCoordinates.length >= 2
    && routeLength > 0;
  const rawMarkerProgress = routeCoordinatesAvailable
    && Number.isFinite(progress)
    ? Math.max(
      routeStartProgress,
      Math.min(1, progress + flockTravelDirection * 0.00035)
    )
    : null;
  if (
    !flockMarker
  ) {

    return;

  }

  const markerMinimum =
    flockTravelDirection < 0
      ? 0
      : routeStartProgress;
  const markerProgress = Math.max(
    markerMinimum,
    Math.min(
      1,
      progress + flockTravelDirection * 0.00035
    )
  );

  const coordinate =
    getRouteCoordinate(
      markerProgress
    );

  if (
    coordinate
  ) {

    flockMarker.setOffset(
      [
        0,
        0
      ]
    );

    flockMarker.setLngLat(coordinate);

  }

}


function setFlockMarkerAsset(
  assetUrl
) {
  if (!flockMarker) return;

  flockMarker.getElement()
    .querySelectorAll('.flock-sheep')
    .forEach((sheep) => {
      sheep.src = assetUrl;
    });
}


function getLadakhRouteCoordinate(
  progress
) {
  if (
    ladakhRouteCoordinates.length < 2
    || ladakhRouteLength === 0
  ) {
    return null;
  }

  const targetDistance = Math.max(
    0,
    Math.min(1, progress)
  ) * ladakhRouteLength;

  let segment = 1;
  while (
    segment < ladakhRouteDistances.length - 1
    && ladakhRouteDistances[segment] < targetDistance
  ) {
    segment += 1;
  }

  const previousDistance = ladakhRouteDistances[segment - 1];
  const segmentDistance =
    ladakhRouteDistances[segment] - previousDistance;
  const ratio = segmentDistance === 0
    ? 0
    : (targetDistance - previousDistance) / segmentDistance;
  const previous = ladakhRouteCoordinates[segment - 1];
  const current = ladakhRouteCoordinates[segment];

  return [
    previous[0] + (current[0] - previous[0]) * ratio,
    previous[1] + (current[1] - previous[1]) * ratio
  ];
}


function getLadakhRouteProgressForCoordinate(coordinate) {
  if (
    ladakhRouteCoordinates.length < 2
    || ladakhRouteLength === 0
    || !Array.isArray(coordinate)
  ) {
    return null;
  }

  let closestDistance = Infinity;
  let closestProgress = 0;
  const latitudeScale = Math.cos(coordinate[1] * Math.PI / 180);

  for (let index = 1; index < ladakhRouteCoordinates.length; index += 1) {
    const start = ladakhRouteCoordinates[index - 1];
    const end = ladakhRouteCoordinates[index];
    const segmentX = (end[0] - start[0]) * latitudeScale;
    const segmentY = end[1] - start[1];
    const pointX = (coordinate[0] - start[0]) * latitudeScale;
    const pointY = coordinate[1] - start[1];
    const segmentLengthSquared = segmentX ** 2 + segmentY ** 2;
    const ratio = segmentLengthSquared === 0
      ? 0
      : Math.max(
        0,
        Math.min(
          1,
          (pointX * segmentX + pointY * segmentY) / segmentLengthSquared
        )
      );
    const distanceX = pointX - segmentX * ratio;
    const distanceY = pointY - segmentY * ratio;
    const distance = distanceX ** 2 + distanceY ** 2;

    if (distance < closestDistance) {
      closestDistance = distance;
      closestProgress = (
        ladakhRouteDistances[index - 1]
        + (ladakhRouteDistances[index] - ladakhRouteDistances[index - 1]) * ratio
      ) / ladakhRouteLength;
    }
  }

  return closestProgress;
}


function updateLadakhFlockPosition(progress) {
  if (!flockMarker) return;

  const coordinate = getLadakhRouteCoordinate(
    Math.max(0, Math.min(1, progress + 0.00035))
  );

  if (coordinate) {
    flockMarker.setLngLat(coordinate);
  }
}


function updateArunachalFlockPosition(
  progress = flockProgress
) {
  if (!flockMarker) return;

  const coordinate = getArunachalRouteCoordinate(
    Math.max(0, Math.min(1, progress))
  ) || STORY[currentStoryIndex]?.routeStop;

  if (coordinate) flockMarker.setLngLat(coordinate);
}


function getArunachalRouteCoordinate(progress) {
  if (!arunachalRouteCoordinates.length || !arunachalRouteLength) return null;
  const target = Math.max(0, Math.min(1, progress)) * arunachalRouteLength;
  let segment = 1;
  while (
    segment < arunachalRouteDistances.length - 1
    && arunachalRouteDistances[segment] < target
  ) segment += 1;
  const previousDistance = arunachalRouteDistances[segment - 1];
  const segmentDistance = arunachalRouteDistances[segment] - previousDistance;
  const ratio = segmentDistance === 0
    ? 0
    : (target - previousDistance) / segmentDistance;
  const previous = arunachalRouteCoordinates[segment - 1];
  const current = arunachalRouteCoordinates[segment];
  return [
    previous[0] + (current[0] - previous[0]) * ratio,
    previous[1] + (current[1] - previous[1]) * ratio
  ];
}


function getArunachalRouteProgressForCoordinate(coordinate) {
  if (!coordinate || !arunachalRouteCoordinates.length || !arunachalRouteLength) return null;
  let nearest = { distance: Infinity, progress: 0 };
  const scale = Math.cos(coordinate[1] * Math.PI / 180);
  for (let index = 1; index < arunachalRouteCoordinates.length; index += 1) {
    const start = arunachalRouteCoordinates[index - 1];
    const end = arunachalRouteCoordinates[index];
    const sx = (end[0] - start[0]) * scale;
    const sy = end[1] - start[1];
    const px = (coordinate[0] - start[0]) * scale;
    const py = coordinate[1] - start[1];
    const length = sx * sx + sy * sy;
    const ratio = length === 0 ? 0 : Math.max(0, Math.min(1, (px * sx + py * sy) / length));
    const distance = Math.hypot(px - sx * ratio, py - sy * ratio);
    if (distance < nearest.distance) {
      nearest = {
        distance,
        progress: (arunachalRouteDistances[index - 1]
          + (arunachalRouteDistances[index] - arunachalRouteDistances[index - 1]) * ratio)
          / arunachalRouteLength
      };
    }
  }
  return nearest.progress;
}


const ARUNACHAL_CHAPTER_PROGRESS = {
  'arunachal-nagazhur-start': 0,
  'arunachal-nguybuche': 0.167931764,
  'arunachal-yangdoh': 0.28638972,
  'arunachal-khawa': 0.415854833,
  'arunachal-se-la-top': 0.620218547,
  'arunachal-dhungkar-tso': 0.715717928,
  'arunachal-nagazhur-return': 1,
  'arunachal-full-route': 1
};


function getArunachalChapterProgress(chapter) {
  return ARUNACHAL_CHAPTER_PROGRESS[chapter?.id];
}


function prepareArunachalRouteCoordinates(
  routeGeoJSON,
  pointsGeoJSON
) {
  const parts = routeGeoJSON.features
    .filter((feature) => feature.geometry?.type === 'LineString')
    .map((feature) => feature.geometry.coordinates);

  const points = pointsGeoJSON.features
    .slice()
    .sort((a, b) => (a.properties?.Sequence || 0) - (b.properties?.Sequence || 0));
  const pointBySequence = new Map(
    points.map((feature) => [feature.properties?.Sequence, feature.geometry.coordinates])
  );
  const distanceTo = (first, second) => Math.hypot(
    (first[0] - second[0]) * Math.cos(first[1] * Math.PI / 180),
    first[1] - second[1]
  );
  const nearestIndex = (line, coordinate) => line.reduce(
    (best, point, index) => {
      const distance = distanceTo(point, coordinate);
      return distance < best.distance ? { index, distance } : best;
    },
    { index: 0, distance: Infinity }
  ).index;

  const outbound = parts.slice().sort((a, b) => b.length - a.length)[0] || [];
  const yangdoh = pointBySequence.get(5);
  const khawa = pointBySequence.get(6);
  const tseringmo = pointBySequence.get(2);
  const yangdohIndex = nearestIndex(outbound, yangdoh);
  const khawaIndex = nearestIndex(outbound, khawa);
  const outboundToKhawa = outbound.slice(0, khawaIndex + 1);
  const returnToYangdoh = outbound.slice(yangdohIndex, khawaIndex + 1).reverse();

  const remaining = parts.filter((part) => part !== outbound);
  const returnPart = remaining.slice().sort(
    (a, b) => distanceTo(a[0], yangdoh) - distanceTo(b[0], yangdoh)
  )[0] || [];
  const homePart = remaining.find((part) => part !== returnPart) || [];
  const orientedReturn = distanceTo(returnPart[0], yangdoh)
    <= distanceTo(returnPart[returnPart.length - 1], yangdoh)
    ? returnPart
    : returnPart.slice().reverse();
  const orientedHome = distanceTo(homePart[0], tseringmo)
    >= distanceTo(homePart[homePart.length - 1], tseringmo)
    ? homePart.slice().reverse()
    : homePart;

  arunachalRouteCoordinates = [
    ...outboundToKhawa,
    ...returnToYangdoh.slice(1),
    ...orientedReturn.slice(1),
    ...orientedHome.slice(1)
  ];
  arunachalRouteDistances = [0];
  arunachalRouteLength = 0;
  for (let index = 1; index < arunachalRouteCoordinates.length; index += 1) {
    const previous = arunachalRouteCoordinates[index - 1];
    const current = arunachalRouteCoordinates[index];
    const scale = Math.cos(((previous[1] + current[1]) / 2) * Math.PI / 180);
    arunachalRouteLength += Math.hypot(
      (current[0] - previous[0]) * scale,
      current[1] - previous[1]
    );
    arunachalRouteDistances.push(arunachalRouteLength);
  }

  return {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'LineString',
        coordinates: arunachalRouteCoordinates
      }
    }]
  };
}


function updateArunachalRouteProgress(
  progress,
  duration = 0,
  startCoordinate = null,
  endCoordinate = null
) {
  if (flockAnimationFrame) {
    cancelAnimationFrame(flockAnimationFrame);
    flockAnimationFrame = null;
  }

  const target = Math.max(0, Math.min(1, progress));
  const start = Math.max(0, Math.min(1, flockProgress));
  if (duration <= 0) {
    flockProgress = target;
    setArunachalRouteProgressPaint(target);
    updateArunachalFlockPosition(target);
    updateJourneyPosition();
    return;
  }

  const startedAt = performance.now();
  const animate = (now) => {
    if (
      activeStoryId === 'arunachal'
      && STORY[currentStoryIndex]?.id === 'arunachal-full-route'
    ) {
      flockAnimationFrame = null;
      return;
    }

    const elapsed = Math.min(1, (now - startedAt) / duration);
    const eased = elapsed * elapsed * elapsed
      * (elapsed * (elapsed * 6 - 15) + 10);
    const value = start + (target - start) * eased;
    flockProgress = value;
    setArunachalRouteProgressPaint(value);
    updateArunachalFlockPosition(value);
    updateJourneyPosition();

    if (elapsed < 1) {
      flockAnimationFrame = requestAnimationFrame(animate);
    }
    else {
      flockAnimationFrame = null;
    }
  };

  flockAnimationFrame = requestAnimationFrame(animate);
}


function setArunachalRouteProgressPaint(
  progress,
  fullOverview = false
) {
  if (!map.getLayer('arunachal-route')) return;

  const value = Math.max(0, Math.min(1, progress));
  const edge = Math.min(0.999, value + 0.001);
  const gradient = createRouteProgressGradient(
    value >= 0.999 && fullOverview
      ? [
          [0, getSeasonRouteColor('summer')],
          [1, getSeasonRouteColor('summer')]
        ]
      : value >= 0.999
        ? [
            [0, 'rgba(91, 76, 56, 0)'],
            [1, getSeasonRouteColor('summer')]
          ]
        : [
            [0, 'rgba(91, 76, 56, 0)'],
            [value, getSeasonRouteColor('summer')],
            [edge, 'rgba(91, 76, 56, 0)'],
            [1, 'rgba(91, 76, 56, 0)']
          ]
  );

  map.setPaintProperty(
    'arunachal-route',
    'line-gradient',
    gradient
  );
}


function prepareLadakhRouteCoordinates(routeGeoJSON) {
  const line = routeGeoJSON.features.find(
    (feature) => feature.geometry?.type === 'LineString'
  )?.geometry.coordinates || [];

  ladakhRouteCoordinates = line;
  ladakhRouteDistances = [0];
  ladakhRouteLength = 0;

  for (let index = 1; index < line.length; index += 1) {
    const previous = line[index - 1];
    const current = line[index];
    const longitudeDistance =
      (current[0] - previous[0])
      * Math.cos(((current[1] + previous[1]) / 2) * Math.PI / 180);
    const latitudeDistance = current[1] - previous[1];

    ladakhRouteLength += Math.sqrt(
      longitudeDistance * longitudeDistance
      + latitudeDistance * latitudeDistance
    );
    ladakhRouteDistances.push(ladakhRouteLength);
  }
}


function setLadakhRouteProgressPaint(
  progress,
  fullOverview = false
) {
  if (!map.getLayer('ladakh-route')) return;

  const value = Math.max(0, Math.min(1, progress));
  const edge = Math.min(0.999, value + 0.001);
  const routeColor = getSeasonRouteColor('summer');
  const gradient = createRouteProgressGradient(
    value >= 0.999 && fullOverview
      ? [
          [0, routeColor],
          [1, routeColor]
        ]
      : value >= 0.999
        ? [
            [0, 'rgba(91, 76, 56, 0)'],
            [1, routeColor]
        ]
      : [
          [0, 'rgba(91, 76, 56, 0)'],
          [value, routeColor],
          [edge, 'rgba(91, 76, 56, 0)'],
          [1, 'rgba(91, 76, 56, 0)']
        ]
  );

  map.setPaintProperty(
    'ladakh-route',
    'line-gradient',
    gradient
  );
}


function updateLadakhRouteProgress(
  progress,
  duration = 0,
  fullOverview = false
) {
  if (flockAnimationFrame) {
    cancelAnimationFrame(flockAnimationFrame);
    flockAnimationFrame = null;
  }

  const target = Math.max(0, Math.min(1, progress));
  const start = flockProgress;

  if (duration <= 0 || Math.abs(target - start) <= 0.001) {
    setLadakhRouteProgressPaint(target, fullOverview);
    flockProgress = target;
    updateLadakhFlockPosition(target);
    updateJourneyPosition();
    return;
  }

  const startedAt = performance.now();
  const animate = (now) => {
    const elapsed = Math.min(1, (now - startedAt) / duration);
    const eased = elapsed * elapsed * elapsed
      * (elapsed * (elapsed * 6 - 15) + 10);
    const value = start + (target - start) * eased;

    setLadakhRouteProgressPaint(value);
    flockProgress = value;
    updateLadakhFlockPosition(value);
    updateJourneyPosition();

    if (elapsed < 1) {
      flockAnimationFrame = requestAnimationFrame(animate);
    }
    else {
      flockAnimationFrame = null;
    }
  };

  flockAnimationFrame = requestAnimationFrame(animate);
}


function prepareRouteCoordinates(
  routeGeoJSON
) {

  const lines = [];

  routeGeoJSON.features.forEach(
    (feature) => {

      if (
        feature.geometry.type === 'LineString'
      ) {

        lines.push(feature.geometry.coordinates);

      }

      if (
        feature.geometry.type === 'MultiLineString'
      ) {

        lines.push(...feature.geometry.coordinates);

      }

    }
  );

  routeCoordinates = lines
    .sort((a, b) => b.length - a.length)[0]
    || [];

  routeDistances = [0];
  routeLength = 0;

  for (
    let index = 1;
    index < routeCoordinates.length;
    index += 1
  ) {

    const previous = routeCoordinates[index - 1];
    const current = routeCoordinates[index];
    const longitudeDistance = (current[0] - previous[0]) * Math.cos(
      ((current[1] + previous[1]) / 2) * Math.PI / 180
    );
    const latitudeDistance = current[1] - previous[1];

    routeLength += Math.sqrt(
      longitudeDistance * longitudeDistance
      + latitudeDistance * latitudeDistance
    );

    routeDistances.push(routeLength);

  }

  routeStartProgress =
    getRouteProgressForCoordinate(
      [76.5326151804133, 32.4444683599394]
    ) || 0;

}


// ============================================================
// RAISED 3D ROUTE
// ============================================================

function createRaisedRouteLayer() {

  const getRoutePoints = () => routeCoordinates.map(
    (coordinate, index) => {
      const elevation = map.queryTerrainElevation(
        coordinate,
        {
          exaggerated: true
        }
      ) || 0;

      const mercator =
        maplibregl.MercatorCoordinate.fromLngLat(
          coordinate,
          elevation + 28
        );

      const previous =
        routeCoordinates[Math.max(0, index - 1)];

      const next =
        routeCoordinates[Math.min(
          routeCoordinates.length - 1,
          index + 1
        )];

      const previousMercator =
        maplibregl.MercatorCoordinate.fromLngLat(
          previous,
          0
        );

      const nextMercator =
        maplibregl.MercatorCoordinate.fromLngLat(
          next,
          0
        );

      const tangentX =
        nextMercator.x - previousMercator.x;

      const tangentY =
        nextMercator.y - previousMercator.y;

      const tangentLength = Math.sqrt(
        tangentX * tangentX
        + tangentY * tangentY
      ) || 1;

      return {
        x: mercator.x,
        y: mercator.y,
        z: mercator.z,
        normalX: -tangentY / tangentLength,
        normalY: tangentX / tangentLength,
        meterScale:
          mercator.meterInMercatorCoordinateUnits(),
        progress:
          routeLength === 0
            ? 0
            : routeDistances[index] / routeLength
      };
    }
  );
  console.log('=== DARCHA ROUTE PROGRESS ===');

inspectRouteProgress([
  77.19755939568283,
  32.67493238488826
]);

console.log('=== HADSAR ROUTE PROGRESS ===');

inspectRouteProgress([
    76.61126,
    32.45489

]);


  let routePoints =
    getRoutePoints();


  const tubeData = [
    {
      radius: 11,
      color: [0.08, 0.055, 0.025],
      alpha: 0.28
    },
    {
      radius: 7,
      color: [0.23, 0.12, 0.035],
      alpha: 0.92
    },
    {
      radius: 3.5,
      color: [0.93, 0.57, 0.16],
      alpha: 1
    }
  ];


  const buildTube = (
    radius
  ) => {
    const vertices = [];
    const ringSegments = 8;

    const rings = routePoints.map(
      (point, index) => {
        const previous = routePoints[
          Math.max(0, index - 1)
        ];

        const next = routePoints[
          Math.min(
            routePoints.length - 1,
            index + 1
          )
        ];

        let tangentX = next.x - previous.x;
        let tangentY = next.y - previous.y;
        let tangentZ = next.z - previous.z;

        const tangentLength = Math.sqrt(
          tangentX * tangentX
          + tangentY * tangentY
          + tangentZ * tangentZ
        ) || 1;

        tangentX /= tangentLength;
        tangentY /= tangentLength;
        tangentZ /= tangentLength;

        let sideX = tangentY;
        let sideY = -tangentX;
        let sideZ = 0;

        const sideLength = Math.sqrt(
          sideX * sideX
          + sideY * sideY
        ) || 1;

        sideX /= sideLength;
        sideY /= sideLength;

        const normalX =
          sideY * tangentZ - sideZ * tangentY;
        const normalY =
          sideZ * tangentX - sideX * tangentZ;
        const normalZ =
          sideX * tangentY - sideY * tangentX;

        return Array.from(
          {
            length: ringSegments
          },
          (_, segment) => {
            const angle =
              segment / ringSegments * Math.PI * 2;
            const radialX =
              sideX * Math.cos(angle)
              + normalX * Math.sin(angle);
            const radialY =
              sideY * Math.cos(angle)
              + normalY * Math.sin(angle);
            const radialZ =
              sideZ * Math.cos(angle)
              + normalZ * Math.sin(angle);
            const offset =
              radius * point.meterScale;

            return {
              x: point.x + radialX * offset,
              y: point.y + radialY * offset,
              z: point.z + radialZ * offset,
              normalX: radialX,
              normalY: radialY,
              normalZ: radialZ,
              progress: point.progress
            };
          }
        );
      }
    );

    for (
      let index = 1;
      index < rings.length;
      index += 1
    ) {
      const previousRing = rings[index - 1];
      const currentRing = rings[index];

      for (
        let segment = 0;
        segment < ringSegments;
        segment += 1
      ) {
        const nextSegment =
          (segment + 1) % ringSegments;
        const corners = [
          previousRing[segment],
          currentRing[segment],
          currentRing[nextSegment],
          previousRing[nextSegment]
        ];

        [
          corners[0],
          corners[1],
          corners[2],
          corners[0],
          corners[2],
          corners[3]
        ].forEach(
          (vertex) => {
            vertices.push(
              vertex.x,
              vertex.y,
              vertex.z,
              vertex.normalX,
              vertex.normalY,
              vertex.normalZ,
              vertex.progress
            );
          }
        );
      }
    }

    return new Float32Array(
      vertices
    );
  };


  const layer = {
    id: 'gaddi-route-3d',

    type: 'custom',

    renderingMode: '3d',

    onAdd(mapInstance, gl) {
      this.map = mapInstance;
      this.gl = gl;

      const vertexShader = gl.createShader(
        gl.VERTEX_SHADER
      );

      gl.shaderSource(
        vertexShader,
        `
          attribute vec3 a_position;
          attribute vec3 a_normal;
          attribute float a_progress;
          uniform mat4 u_matrix;
          varying float v_progress;
          varying vec3 v_normal;

          void main() {
            gl_Position = u_matrix * vec4(a_position, 1.0);
            v_progress = a_progress;
            v_normal = a_normal;
          }
        `
      );

      gl.compileShader(
        vertexShader
      );

      const fragmentShader = gl.createShader(
        gl.FRAGMENT_SHADER
      );

      gl.shaderSource(
        fragmentShader,
        `
          precision highp float;

          uniform float u_progress;
          uniform vec3 u_color;
          uniform float u_alpha;

          varying float v_progress;
          varying vec3 v_normal;

          void main() {
            if (v_progress > u_progress) {
              discard;
            }

            float head = 1.0 - smoothstep(
              0.0,
              0.045,
              abs(v_progress - u_progress)
            );

            vec3 color = mix(
              u_color,
              vec3(1.0, 0.82, 0.42),
              head * 0.58
            );

            vec3 lightDirection = normalize(
              vec3(-0.45, -0.55, 0.9)
            );

            float lighting = 0.38 + 0.62 * max(
              dot(
                normalize(v_normal),
                lightDirection
              ),
              0.0
            );

            gl_FragColor = vec4(
              color * lighting,
              u_alpha + head * 0.16
            );
          }
        `
      );

      gl.compileShader(
        fragmentShader
      );

      this.program = gl.createProgram();

      gl.attachShader(
        this.program,
        vertexShader
      );

      gl.attachShader(
        this.program,
        fragmentShader
      );

      gl.linkProgram(
        this.program
      );

      this.positionLocation =
        gl.getAttribLocation(
          this.program,
          'a_position'
        );

      this.normalLocation =
        gl.getAttribLocation(
          this.program,
          'a_normal'
        );

      this.progressLocation =
        gl.getAttribLocation(
          this.program,
          'a_progress'
        );

      this.matrixLocation =
        gl.getUniformLocation(
          this.program,
          'u_matrix'
        );

      this.routeProgressLocation =
        gl.getUniformLocation(
          this.program,
          'u_progress'
        );

      this.colorLocation =
        gl.getUniformLocation(
          this.program,
          'u_color'
        );

      this.alphaLocation =
        gl.getUniformLocation(
          this.program,
          'u_alpha'
        );

      this.buffers = tubeData.map(
        (tube) => {
          const buffer = gl.createBuffer();
          const data = buildTube(
            tube.radius
          );

          gl.bindBuffer(
            gl.ARRAY_BUFFER,
            buffer
          );

          gl.bufferData(
            gl.ARRAY_BUFFER,
            data,
            gl.STATIC_DRAW
          );

          return {
            ...tube,
            buffer,
            vertexCount: data.length / 7
          };
        }
      );

      gl.bindBuffer(
        gl.ARRAY_BUFFER,
        null
      );
    },

    setProgress(progress) {
      this.progress = progress;
      map.triggerRepaint();
    },

    setVisible(visible) {
      this.visible = visible;
      map.triggerRepaint();
    },

    refreshTerrain() {
      routePoints =
        getRoutePoints();

      if (
        !this.buffers
      ) {
        return;
      }

      this.buffers.forEach(
        (tube) => {
          const data = buildTube(
            tube.radius
          );

          this.gl.bindBuffer(
            this.gl.ARRAY_BUFFER,
            tube.buffer
          );

          this.gl.bufferData(
            this.gl.ARRAY_BUFFER,
            data,
            this.gl.STATIC_DRAW
          );
        }
      );

      this.gl.bindBuffer(
        this.gl.ARRAY_BUFFER,
        null
      );

      map.triggerRepaint();
    },

    progress: 0,

    visible: false,

    render(gl, args) {
      if (
        !this.visible
        || !this.program
        || !routePoints.length
      ) {
        return;
      }

      const hadDepthTest =
        gl.isEnabled(
          gl.DEPTH_TEST
        );

      const hadCullFace =
        gl.isEnabled(
          gl.CULL_FACE
        );

      const hadBlend =
        gl.isEnabled(
          gl.BLEND
        );

      const hadDepthWrite =
        gl.getParameter(
          gl.DEPTH_WRITEMASK
        );

      const matrix =
        args.defaultProjectionData?.mainMatrix
        || args.mainMatrix
        || args.matrix;

      gl.useProgram(
        this.program
      );

      gl.uniformMatrix4fv(
        this.matrixLocation,
        false,
        matrix
      );

      gl.uniform1f(
        this.routeProgressLocation,
        this.progress
      );

      gl.enable(
        gl.BLEND
      );

      gl.blendFunc(
        gl.SRC_ALPHA,
        gl.ONE_MINUS_SRC_ALPHA
      );

      gl.disable(
        gl.CULL_FACE
      );

      gl.depthMask(
        false
      );

      this.buffers.forEach(
        (tube) => {
          gl.bindBuffer(
            gl.ARRAY_BUFFER,
            tube.buffer
          );

          gl.enableVertexAttribArray(
            this.positionLocation
          );

          gl.vertexAttribPointer(
            this.positionLocation,
            3,
            gl.FLOAT,
            false,
            28,
            0
          );

          gl.enableVertexAttribArray(
            this.normalLocation
          );

          gl.vertexAttribPointer(
            this.normalLocation,
            3,
            gl.FLOAT,
            false,
            28,
            12
          );

          gl.enableVertexAttribArray(
            this.progressLocation
          );

          gl.vertexAttribPointer(
            this.progressLocation,
            1,
            gl.FLOAT,
            false,
            28,
            24
          );

          gl.uniform3fv(
            this.colorLocation,
            tube.color
          );

          gl.uniform1f(
            this.alphaLocation,
            tube.alpha
          );

          gl.drawArrays(
            gl.TRIANGLES,
            0,
            tube.vertexCount
          );
        }
      );

      gl.bindBuffer(
        gl.ARRAY_BUFFER,
        null
      );

      gl.depthMask(
        hadDepthWrite
      );

      if (
        hadDepthTest
      ) {
        gl.enable(
          gl.DEPTH_TEST
        );
      }

      if (
        hadCullFace
      ) {
        gl.enable(
          gl.CULL_FACE
        );
      }

      if (
        hadBlend
      ) {
        gl.enable(
          gl.BLEND
        );
      }
      else {
        gl.disable(
          gl.BLEND
        );
      }
    }
  };


  return layer;

}


// ============================================================
// MAP LAYER VISIBILITY
// ============================================================

function updateMapVisibility() {

  // Route begins at Bharmour.
  //
  // STORY:
  // 0 Himachal
  // 1 Bharmour
  // 2 Kugti
  // ...

  const showRoute =
    !atlasMode
    &&
    activeStoryId === 'himachal'
    &&
    currentStoryIndex >= 1;

  const showActiveFlockRoute =
    showRoute
    || (
      !atlasMode
      && activeStoryId === 'ladakh'
      && currentStoryIndex >= 1
    )
    || (
      !atlasMode
      && activeStoryId === 'arunachal'
      && currentStoryIndex >= 1
    );

  const showHimachalBoundary =
    !atlasMode
    && activeStoryId === 'himachal';

  const showKugtiContext =
    !atlasMode
    && activeStoryId === 'himachal'
    &&
    STORY[
      currentStoryIndex
    ].showKugtiContext === true;

  const showTandiRiver = false;

  const showLadakhStory =
    !atlasMode
    && activeStoryId === 'ladakh'
    && currentStoryIndex >= 1;

  const showArunachalStory =
    !atlasMode
    && activeStoryId === 'arunachal'
    && currentStoryIndex >= 1;


  const visibility =
    showRoute
      ? 'visible'
      : 'none';

  const activeRouteColor = getSeasonRouteColor(
    getChapterSeason(STORY[currentStoryIndex])
  );

  [
    'migration-route-base',
    'migration-route',
    'migration-route-highlight'
  ].forEach(
    (layerId) => {
      if (map.getLayer(layerId)) {
        map.setPaintProperty(
          layerId,
          layerId.endsWith('points')
            ? 'text-color'
            : 'line-color',
          activeRouteColor
        );
      }
    }
  );


  if (
    route3dLayer
  ) {
    route3dLayer.setVisible(
      showRoute
    );
  }

  [
    'himachal-boundary-fill',
    'himachal-boundary-outline'
  ].forEach(
    (layerId) => {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(
          layerId,
          'visibility',
          showHimachalBoundary ? 'visible' : 'none'
        );
      }
    }
  );

  [
    ['ladakh', 'ladakh-boundary-fill'],
    ['ladakh', 'ladakh-boundary-outline'],
    ['arunachal', 'arunachal-boundary-fill'],
    ['arunachal', 'arunachal-boundary-outline']
  ].forEach(
    ([stateId, layerId]) => {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(
          layerId,
          'visibility',
          (
            atlasMode
            && selectedOverviewState === stateId
          )
          || (
            !atlasMode
            && activeStoryId === stateId
          )
            ? 'visible'
            : 'none'
        );
      }
    }
  );

  [
    'ladakh-route-casing',
    'ladakh-route',
    'ladakh-route-points',
    'ladakh-route-labels'
  ].forEach(
    (layerId) => {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(
          layerId,
          'visibility',
          showLadakhStory && layerId !== 'ladakh-route-casing'
            ? 'visible'
            : 'none'
        );
      }
    }
  );

  [
    'arunachal-route',
    'arunachal-route-points',
    'arunachal-route-labels'
  ].forEach(
    (layerId) => {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(
          layerId,
          'visibility',
          showArunachalStory ? 'visible' : 'none'
        );
      }
    }
  );


  [

    'route-points',
    'route-labels',
    'migration-route',
    'migration-route-highlight',
    'kugti-sanctuary-fill',
    'kugti-sanctuary-outline',
    'tandi-river-shadow',
    'tandi-river-water',
    'tandi-river-flow'

  ]

    .forEach(
      (layerId) => {

        if (
          map.getLayer(
            layerId
          )
        ) {

          map.setLayoutProperty(

            layerId,

            'visibility',

            visibility

          );

        }

      }
    );

  [
    'individual-ladakh-points',
    'individual-ladakh-labels'
  ].forEach(
    (layerId) => {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(
          layerId,
          'visibility',
          'none'
        );
      }
    }
  );


  if (
    templeMarker
  ) {

    templeMarker.getElement().style.display =
      showKugtiContext
        ? 'flex'
        : 'none';

  }


  if (
    sanctuaryLabelMarker
  ) {

    sanctuaryLabelMarker.getElement().style.display =
      showKugtiContext
        ? 'block'
        : 'none';

  }


  [
    'tandi-river-shadow',
    'tandi-river-water',
    'tandi-river-flow'
  ].forEach(
    (layerId) => {

      if (
        map.getLayer(layerId)
      ) {

        map.setPaintProperty(
          layerId,
          'line-opacity',
          showTandiRiver
            ? layerId === 'tandi-river-shadow'
              ? 0.9
              : layerId === 'tandi-river-water'
                ? 0.88
                : 0.9
            : 0
        );

      }

    }
  );


  if (
    flockMarker
  ) {

    flockMarker.getElement().style.display = showActiveFlockRoute
      ? 'block'
      : 'none';

  }


  if (
    showRoute
  ) {

    if (
      activeStoryId === 'himachal'
      && STORY[currentStoryIndex]?.id === 'full-route'
    ) {
      if (flockAnimationFrame) {
        cancelAnimationFrame(flockAnimationFrame);
        flockAnimationFrame = null;
      }
      setRouteProgressPaint(1, 'summer', true);
      flockProgress = 0;
      updateFlockPosition(0);
    }
    else {

      updateRouteProgress(

        getStoryRouteProgress(
          STORY[
            currentStoryIndex
          ]
        ),
        {
          migrationPhase:
            STORY[currentStoryIndex]?.migrationPhase,
          season: getChapterSeason(STORY[currentStoryIndex])
        }

      );

    }

  }
  else if (
    !atlasMode
    && activeStoryId === 'arunachal'
    && currentStoryIndex >= 1
  ) {
    setArunachalRouteProgressPaint(
      flockProgress,
      STORY[currentStoryIndex]?.id === 'arunachal-full-route'
    );
    updateArunachalFlockPosition(flockProgress);
  }
  else if (
    !atlasMode
    && activeStoryId === 'ladakh'
    && currentStoryIndex >= 1
  ) {
    updateLadakhRouteProgress(
      getLadakhRouteProgressForCoordinate(
        STORY[currentStoryIndex]?.routeStop
      ) || 0,
      0,
      STORY[currentStoryIndex]?.id === 'ladakh-full-route'
    );
  }

}


// ============================================================
// MAP INTERACTION
// ============================================================

function disableMapInteraction() {

  map.dragPan.disable();

  map.dragRotate.disable();

  map.scrollZoom.disable();

  map.touchZoomRotate.disable();

  map.doubleClickZoom.disable();

  map.keyboard.disable();

}


function enableMapInteraction() {

  map.dragPan.enable();

  map.dragRotate.enable();

  map.scrollZoom.enable();

  map.touchZoomRotate.enable();

  map.doubleClickZoom.enable();

  map.keyboard.enable();

}


// ============================================================
// CAMERA PROMISE
// ============================================================

function easeCamera(
  options
)
{

  return new Promise(
    (resolve) => {

      let finished =
        false;


      const finish =
        () => {

          if (
            finished
          ) {

            return;

          }


          finished =
            true;


          map.off(
            'moveend',
            finish
          );


          resolve();

        };


      map.once(
        'moveend',
        finish
      );


      map.easeTo(
        options
      );


      setTimeout(

        finish,

        (options.duration || 0)
        +
        600

      );

    }
  );

}

// ============================================================
// CONTINUOUS CAMERA FLIGHT THROUGH WAYPOINTS
// ============================================================

function flyCameraThroughWaypoints(
  waypoints,
  duration = 9000
) {

  return new Promise((resolve) => {

    if (waypoints.length < 2) {
      resolve();
      return;
    }

    const startedAt = performance.now();




function interpolateCamera(progress) {

  const segments = waypoints.length - 1;
  const position = Math.min(
  Math.max(progress * segments, 0),
  segments
);

const index = Math.min(
  Math.floor(position),
  segments - 1
);

const t = Math.max(
  0,
  Math.min(1, position - index)
);

  const from = waypoints[index];
  const to = waypoints[index + 1];


  const lerp = (a, b, t) => a + (b - a) * t;

  const bearingDifference =
    ((to.bearing - from.bearing + 540) % 360) - 180;

  return {
    center: [
      lerp(from.center[0], to.center[0], t),
      lerp(from.center[1], to.center[1], t)
    ],

    zoom: lerp(from.zoom, to.zoom, t),

    pitch: lerp(from.pitch, to.pitch, t),

    bearing: from.bearing + bearingDifference * t
  };
}


    function animate(now) {

      const elapsed = now - startedAt;

      const rawProgress = Math.min(
        1,
        elapsed / duration
      );

      // Smooth acceleration at the beginning and
      // deceleration at the end of the complete flight.
      const progress = rawProgress;

      const camera = interpolateCamera(progress);

      map.jumpTo(camera);

      if (rawProgress < 1) {
        requestAnimationFrame(animate);
      } else {
        resolve();
      }
    }

    requestAnimationFrame(animate);

  });

}


// ============================================================
// SIMPLE CAMERA
// ============================================================

async function simpleCameraMove(
  destination,
  duration = 2600
) {

  await easeCamera({

    center:
      destination.center,

    zoom:
      destination.zoom,

    pitch:
      destination.pitch,

    bearing:
      destination.bearing,

    duration,

    easing:
      (t) =>
        t * t * t * (t * (t * 6 - 15) + 10)

  });

}


// ============================================================
// MIGRATION TRAVEL CAMERA
// ============================================================

function getTravelCamera(

  fromIndex,
  toIndex
) {const fromId = STORY[fromIndex]?.id;
const toId = STORY[toIndex]?.id;

  // Bharmour → Kugti

  if (
    fromId === 'bharmour'
    &&
    toId === 'kugti'
  ) {

    return {

      zoom:
        12.4,

      pitch:
        57,

      duration1:
        1100,

      duration2:
        1900

    };

  }


  // Kugti → Kartik Swami Temple

  if (
    fromId === 'kugti'
    &&
    toId === 'kartik-swami-temple'
  ) {

    return {

      zoom:
        13.7,

      pitch:
        64,

      duration1:
        1200,

      duration2:
        1800

    };

  }


  // Kartik Swami Temple → Kugti - Jot

  if (
    fromId === 'kartik-swami-temple'
    &&
    toId === 'kugti-jot'
  ) {

    return {

      zoom:
        13.2,

      pitch:
        60,

      duration1:
        1000,

      duration2:
        2200

    };

  }
  // ======================================================
// Kugti Jot → Tandi
// ======================================================

if (
  fromId === 'kugti-jot'
  &&
  toId === 'tandi'
) {

  return {
    zoom: 12.2,
    pitch: 48,
    duration1: 1400,
    duration2: 2400
  };

}


  return {

    zoom:
      12.1,

    pitch:
      52,

    duration1:
      1000,

    duration2:
      1900

  };

}


// ============================================================
// MIGRATION CAMERA
// ============================================================

async function migrationCameraMove(
  fromIndex,
  toIndex
) {

  const destination = STORY[toIndex];
  const travel = getTravelCamera(fromIndex, toIndex);

  if (activeStoryId === 'arunachal') {
    const startProgress = Number.isFinite(
      getArunachalChapterProgress(STORY[fromIndex])
    )
      ? getArunachalChapterProgress(STORY[fromIndex])
      : flockProgress;
    const endProgress = Number.isFinite(
      getArunachalChapterProgress(destination)
    )
      ? getArunachalChapterProgress(destination)
      : startProgress;
    const duration = 2600;
    const startedAt = performance.now();

    const animateMiniMapPosition = (now) => {
      const progress = Math.min(
        1,
        (now - startedAt) / duration
      );
      const eased = progress * progress * progress
        * (progress * (progress * 6 - 15) + 10);
      const routeProgress = startProgress
        + (endProgress - startProgress) * eased;
      const coordinate = getArunachalRouteCoordinate(routeProgress);

      miniMapController?.setJourneyState({
        chapter: destination,
        routeId: 'primary',
        coordinate
      });

      if (progress < 1) {
        requestAnimationFrame(animateMiniMapPosition);
      }
    };

    await Promise.all([
      simpleCameraMove(destination, duration),
      new Promise((resolve) => {
        requestAnimationFrame((now) => {
          animateMiniMapPosition(now);
          resolve();
        });
      })
    ]);
    return;
  }

  if (
    destination.migrationPhase === 'autumn-return'
  ) {
    const startCenter = map.getCenter().toArray();
    const approachCenter = [
      startCenter[0]
        + (destination.center[0] - startCenter[0]) * 0.55,
      startCenter[1]
        + (destination.center[1] - startCenter[1]) * 0.55
    ];

    await easeCamera({
      center: approachCenter,
      zoom: travel.zoom,
      pitch: travel.pitch,
      bearing: destination.bearing,
      duration: travel.duration1 + 500,
      easing: (t) => t * t * (3 - 2 * t)
    });

    await easeCamera({
      center: destination.center,
      zoom: destination.zoom,
      pitch: destination.pitch,
      bearing: destination.bearing,
      duration: travel.duration2 + 500,
      easing: (t) => t * t * (3 - 2 * t)
    });

    return;
  }

    // ======================================================
  // CINEMATIC MOUNTAIN PASS — KUGTI JOT
  // ======================================================

  if (
    STORY[fromIndex]?.id === 'kartik-swami-temple' &&
    destination.id === 'kugti-jot'
  ) {

    const startCenter = map.getCenter().toArray();

    // Temporary approach viewpoint between the temple
    // and the mountain pass.
    const approachCenter = [
      startCenter[0] +
        (destination.center[0] - startCenter[0]) * 0.55,

      startCenter[1] +
        (destination.center[1] - startCenter[1]) * 0.55
    ];

    // Stage 1 — Pull back and approach the mountains.
    await easeCamera({
      center: approachCenter,
      zoom: 11.8,
      pitch: 55,
      bearing: destination.bearing,
      duration: 2400,
      easing: (t) => t * t * (3 - 2 * t)
    });

    // Stage 2 — Move into the saved pass viewpoint.
    await easeCamera({
      center: destination.center,
      zoom: destination.zoom,
      pitch: destination.pitch,
      bearing: destination.bearing,
      duration: 2800,
      easing: (t) => t * t * (3 - 2 * t)
    });

    return;
  }

// ======================================================
// KUGTI JOT → TANDI — SMOOTH CAMERA TRANSITION
// ======================================================

if (
  STORY[fromIndex]?.id === 'kugti-jot' &&
  destination.id === 'tandi'
) {

  // Stage 1 — Pull back from a different direction
  await easeCamera({
    center: [76.894781, 32.602374],
    zoom: 12.96,
    pitch: 64.5,
    bearing: -108.39,
    duration: 2200,
    easing: t => t * t * (3 - 2 * t)
  });

  // Stage 2 — Move towards Tandi
  await easeCamera({
    center: destination.center,
    zoom: destination.zoom,
    pitch: destination.pitch,
    bearing: destination.bearing,
    duration: 2600,
    easing: t => t * t * (3 - 2 * t)
  });

  return;
}

if (
  STORY[fromIndex]?.id === 'kugti-jot' &&
  destination.id === 'tandi'
) {

  const cameraWaypoints = [

    // Start from the current camera position.
    {
      center: map.getCenter().toArray(),
      zoom: map.getZoom(),
      pitch: map.getPitch(),
      bearing: map.getBearing()
    },

    // Waypoint 1 — Leaving Kugti Jot.
    {
      center: [76.844651, 32.554483],
      zoom: 13.313,
      pitch: 66,
      bearing: -145.06
    },

    // Waypoint 2 — Mountain traverse.
    {
      center: [76.894781, 32.602374],
      zoom: 12.96,
      pitch: 64.5,
      bearing: -108.39
    },

    // Waypoint 3 — Turning towards Tandi.
    {
      center: [76.94738, 32.600003],
      zoom: 12.857,
      pitch: 53.52,
      bearing: 0
    },

    // Waypoint 4 — Above Tandi.
    {
      center: [76.980444, 32.554338],
      zoom: 13.741,
      pitch: 48.02,
      bearing: 43.21
    },

    // Finish at the existing Tandi chapter camera.
    {
      center: destination.center,
      zoom: destination.zoom,
      pitch: destination.pitch,
      bearing: destination.bearing
    }

  ];

  await flyCameraThroughWaypoints(
    cameraWaypoints,
    6500
  );

  return;
}




// This determines the camera transitions for all the routes and route points
  await easeCamera({
    center: destination.center,
    zoom: destination.zoom,
    pitch: destination.pitch,
    bearing: destination.bearing,
    duration: travel.duration1 + travel.duration2,
    easing: (t) =>
      t * t * t * (t * (t * 6 - 15) + 10)
  });

}


// ============================================================
// ENTER STATE STORY
// ============================================================

async function enterStateCaseStudy(caseStudy) {

  if (
    cameraAnimating
  ) {

    return;

  }

  if (!storyReady) {
    pendingCaseStudy = caseStudy;
    return;
  }


  cameraAnimating =
    true;

  selectedOverviewState = null;

  const storyConfig =
    STORY_REGISTRY[caseStudy.storyId || caseStudy.id]
    || STORY_REGISTRY.himachal;

  STORY = storyConfig.chapters;
  activeDialogues = storyConfig.dialogues;
  activeStoryId = storyConfig.id;
  renderLegend(activeStoryId);
  setFlockMarkerAsset(
    activeStoryId === 'arunachal'
      ? '/data/images/Yak.svg'
      : '/data/images/sheep.svg'
  );
  activeStoryConfig = storyConfig;
  activeSeasonCycle =
    storyConfig.seasons || SEASON_CYCLES.himachal;
  activeElevationRange =
    storyConfig.elevationRange || ELEVATION_RANGES.himachal;
  miniMapController?.setState(miniMapConfigForStory());
  elevationProfileRenderer?.setProfile(storyConfig.elevationProfile?.data || null);
  updateProgressStopsForStory();


  disableMapInteraction();


  // Fade atlas text and markers.

  atlasHome.classList.add(
    'leaving'
  );


  document.body.classList.add(
    'case-study-active'
  );


  // Hide marker labels during the flight.

  document
    .querySelectorAll(
      '.case-study-marker'
    )
    .forEach(
      (marker) => {

        marker.classList.add(
          'leaving'
        );

      }
    );


  try {

    currentStoryIndex =
      0;

    if (activeStoryId === 'ladakh') {
      flockProgress = 0;
      updateLadakhFlockPosition(0);
    }
    else if (activeStoryId === 'arunachal') {
      flockProgress = 0;
      updateArunachalFlockPosition(0);
      flockMarker?.getElement().style.setProperty(
        'display',
        'none'
      );
    }
    else {
      flockProgress = routeStartProgress;
      updateFlockPosition(routeStartProgress);
    }


    // India → Himachal.

    await simpleCameraMove(

      STORY[0],

      3000

    );


    atlasMode =
      false;


    atlasHome.classList.add(
      'hidden'
    );


    document
      .querySelectorAll(
        '.case-study-marker'
      )
      .forEach(
        (marker) => {

          marker.style.display =
            'none';

        }
      );


    storyPanel.classList.remove(
      'hidden'
    );
    chapterIdentity.classList.remove('hidden');


    updateMapVisibility();
    updateJourneyInterface();

    updateStoryPanel();

  }


  catch (
    error
  ) {

    console.error(
      'Could not enter Himachal case study:',
      error
    );

  }


  finally {

    cameraAnimating =
      false;


    enableMapInteraction();

  }

}


// ============================================================
// RETURN TO ATLAS
// ============================================================

async function returnToAtlas() {

  if (
    cameraAnimating
  ) {

    return;

  }


  cameraAnimating =
    true;


  disableMapInteraction();


  legend.classList.remove(
    'visible'
  );


  storyPanel.classList.add(
    'hidden'
  );
  chapterIdentity.classList.add('hidden');


  updateMapVisibility();


  try {

    await simpleCameraMove(

      ATLAS_CAMERA,

      3000

    );


    atlasMode =
      true;


    document.body.classList.remove(
      'case-study-active'
    );


    atlasHome.classList.remove(
      'hidden',
      'leaving'
    );


    document
      .querySelectorAll(
        '.case-study-marker'
      )
      .forEach(
        (marker) => {

          marker.style.display =
            'flex';


          marker.classList.remove(
            'leaving'
          );

        }
      );


    currentStoryIndex =
      0;

    STORY = HIMACHAL_STORY;
    activeDialogues = HIMACHAL_DIALOGUES;
    activeStoryId = 'himachal';
    setFlockMarkerAsset('/data/images/sheep.svg');
    activeStoryConfig = STORY_REGISTRY.himachal;
    activeSeasonCycle = SEASON_CYCLES.himachal;
    activeElevationRange = ELEVATION_RANGES.himachal;
    miniMapController?.setState(miniMapConfigForStory());
    elevationProfileRenderer?.setProfile(activeStoryConfig.elevationProfile?.data || null);
    updateProgressStopsForStory();
    flockProgress = routeStartProgress;
    updateFlockPosition(routeStartProgress);


    updateMapVisibility();
    updateJourneyInterface();

  }


  catch (
    error
  ) {

    console.error(
      'Could not return to atlas:',
      error
    );

  }


  finally {

    cameraAnimating =
      false;


    enableMapInteraction();

  }

}


// ============================================================


// ============================================================
// STORY CHAPTER CHANGE
// ============================================================

async function goToChapter(
  destinationIndex
) {

  const destinationIsValid = Number.isInteger(destinationIndex)
    && destinationIndex >= 0
    && destinationIndex < STORY.length;
  if (
    atlasMode
    ||
    !storyReady
    ||
    cameraAnimating
  ) {

    return;

  }


  if (
    destinationIndex < 0
    ||
    destinationIndex >= STORY.length
    ||
    destinationIndex === currentStoryIndex
  ) {

    return;

  }


  const previousIndex =
    currentStoryIndex;


  const destination =
    STORY[
      destinationIndex
    ];

  cameraAnimating =
    true;


  disableMapInteraction();


  storyPanel.classList.add(
    'travelling'
  );


  scrollHint.textContent =
    'Following the journey…';

  const transitionDuration =
    previousIndex === 0
    || destinationIndex === 0
      ? 3300
      : destination.id === 'full-route'
        || destination.id === 'ladakh-full-route'
        ? 3000
        : (() => {
            const travel = getTravelCamera(
              previousIndex,
              destinationIndex
            );

            return travel.duration1 + travel.duration2;
          })();

  if (
    activeStoryId === 'himachal'
    && destinationIndex >= 1
  ) {

    [
      'route-points',
      'route-labels',
      'migration-route',
      'migration-route-highlight',
      'migration-route-endpoint-connectors',
      'kugti-sanctuary-fill',
      'kugti-sanctuary-outline'
    ].forEach(
      (layerId) => {

        if (
          map.getLayer(layerId)
        ) {

          map.setLayoutProperty(
            layerId,
            'visibility',
            'visible'
          );

        }

      }
    );
const isAutumnReturn =
  destination.migrationPhase === 'autumn-return';
setHimachalEndpointConnector(destination.id);

const targetProgress =
  getStoryRouteProgress(destination);

if (Number.isFinite(targetProgress) && destination.id !== 'full-route') {
  const isInitialBharmour =
  destination.id === 'bharmour' &&
  previousIndex === 0;

  if (isInitialBharmour) {

  updateRouteProgress(
    targetProgress,
    {
      duration: 0,
      animate: false,
      migrationPhase: 'summer',
      season: getChapterSeason(destination)
    }
  );

} else {

      updateRouteProgress(
    targetProgress,
    {
      duration: transitionDuration,
      migrationPhase: isAutumnReturn
        ? 'autumn-return'
        : 'summer',
      routeLineProgress:
        isAutumnReturn
          ? destination.id === 'ispur'
            ? 0
            : Math.max(0, targetProgress - 0.00035)
          : undefined,
      season: getChapterSeason(destination)
    }
  );

}

} else {

  console.warn(
    'Skipping invalid route progress for:',
    destination.id
  );

}

}
else if (
  activeStoryId === 'ladakh'
  && destinationIndex >= 1
) {
  [
    'ladakh-route-casing',
    'ladakh-route',
    'ladakh-route-points',
    'ladakh-route-labels'
  ].forEach(
    (layerId) => {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(
          layerId,
          'visibility',
          layerId === 'ladakh-route-casing'
            ? 'none'
            : 'visible'
        );
      }
    }
  );

  updateLadakhRouteProgress(
    getLadakhRouteProgressForCoordinate(
      destination.routeStop
    ) || 0,
    transitionDuration
  );
}
else if (
  activeStoryId === 'arunachal'
  && destinationIndex >= 1
) {
  flockMarker?.getElement().style.setProperty(
    'display',
    'block'
  );

  [
    'arunachal-route',
    'arunachal-route-points',
    'arunachal-route-labels'
  ].forEach(
    (layerId) => {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(
          layerId,
          'visibility',
          'visible'
        );
      }
    }
  );

  updateArunachalRouteProgress(
    Number.isFinite(getArunachalChapterProgress(destination))
      ? getArunachalChapterProgress(destination)
      : flockProgress,
    transitionDuration,
    null,
    null
  );
}
else {

  updateRouteProgress(
      0,
      {
        duration: transitionDuration,
        season: getChapterSeason(destination)
      }
    );

  }


  try {

    // Himachal → Bharmour.

    if (
      previousIndex === 0
      ||
      destinationIndex === 0
    ) {

      await simpleCameraMove(

        destination,

        3300

      );

    }


    // Final full route.

    else if (
      destination.id ===
      'full-route'
    ) {

      await simpleCameraMove(

        destination,

        3000

      );

    }


    // Route journey.

    else {

      await migrationCameraMove(

        previousIndex,

        destinationIndex

      );

    }


    currentStoryIndex =
      destinationIndex;

    updateMapVisibility();

    if (
      activeStoryId === 'arunachal'
      && destination.id === 'arunachal-full-route'
    ) {
      if (flockAnimationFrame) {
        cancelAnimationFrame(flockAnimationFrame);
        flockAnimationFrame = null;
      }
      flockProgress = 1;
      setArunachalRouteProgressPaint(1, true);
      updateArunachalFlockPosition(1);
      updateJourneyPosition();
    }

    updateJourneyInterface();

    updateStoryPanel();

  }


  catch (
    error
  ) {

    console.error(
      'Story transition error:',
      error
    );

  }


  finally {

    cameraAnimating =
      false;


    enableMapInteraction();


    storyPanel.classList.remove(
      'travelling'
    );

  }

}


// ============================================================
// SCROLL NAVIGATION
//
// IMPORTANT:
//
// Scroll does NOTHING on the India atlas home.
//
// The user must deliberately choose a case study first.
// ============================================================

window.addEventListener(

  'wheel',

  (event) => {

    if (
      atlasMode
      || journeyExploreMode
      ||
      cameraComposer?.isScrollEnabled() === false
      ||
      !storyReady
      ||
      cameraAnimating
      ||
      scrollLocked
    ) {

      return;

    }


    if (
      Math.abs(
        event.deltaY
      )
      <
      12
    ) {

      return;

    }


    scrollLocked =
      true;


    if (
      event.deltaY > 0
    ) {

      const nextIndex =
        Math.min(

          currentStoryIndex + 1,

          STORY.length - 1

        );


      if (
        nextIndex !==
        currentStoryIndex
      ) {

        goToChapter(
          nextIndex
        );

      }

    }


    else {

      const previousIndex =
        Math.max(

          currentStoryIndex - 1,

          0

        );


      if (
        previousIndex !==
        currentStoryIndex
      ) {

        goToChapter(
          previousIndex
        );

      }

    }


    setTimeout(
      () => {

        scrollLocked =
          false;

      },
      750
    );

  },

  {
    passive: true
  }

);


// ============================================================
// MAP LOAD
// ============================================================

map.on(

  'load',

  async () => {

    try {

      // ======================================================
      // TERRAIN
      // ======================================================

      map.setTerrain({

        source:
          'terrain',

        exaggeration:
          1.35

      });



      try {
        const himachalBoundaryResponse = await fetch(
          HIMACHAL_BOUNDARY_URL
        );

        if (!himachalBoundaryResponse.ok) {
          throw new Error(
            `Could not load Himachal boundary: ${himachalBoundaryResponse.status}`
          );
        }

        const himachalBoundaryGeoJSON =
          await himachalBoundaryResponse.json();

        map.addSource(
          'himachal-boundary',
          {
            type: 'geojson',
            data: himachalBoundaryGeoJSON
          }
        );

        map.addLayer({
          id: 'himachal-boundary-fill',
          type: 'fill',
          source: 'himachal-boundary',
          layout: {
            visibility: 'none'
          },
          paint: {
            'fill-color': '#8fa66f',
            'fill-opacity': 0.06
          }
        });

        map.addLayer({
          id: 'himachal-boundary-outline',
          type: 'line',
          source: 'himachal-boundary',
          layout: {
            visibility: 'none',
            'line-cap': 'round',
            'line-join': 'round'
          },
          paint: {
            'line-color': '#b7c995',
            'line-width': [
              'interpolate',
              ['linear'],
              ['zoom'],
              5,
              2,
              8,
              3,
              12,
              4.5
            ],
            'line-opacity': 0.78
          }
        });
      }
      catch (error) {
        console.warn(
          'Himachal boundary unavailable:',
          error
        );
      }


      try {
        const [ladakhResponse, arunachalResponse] =
          await Promise.all([
            fetch(LADAKH_BOUNDARY_URL),
            fetch(ARUNACHAL_BOUNDARY_URL)
          ]);

        if (!ladakhResponse.ok || !arunachalResponse.ok) {
          throw new Error('Could not load Ladakh or Arunachal boundary.');
        }

        const [ladakhBoundaryGeoJSON, arunachalBoundaryGeoJSON] =
          await Promise.all([
            ladakhResponse.json(),
            arunachalResponse.json()
          ]);

        [
          {
            id: 'ladakh',
            data: ladakhBoundaryGeoJSON,
            fillColor: '#8fa66f',
            color: '#b7c995'
          },
          {
            id: 'arunachal',
            data: arunachalBoundaryGeoJSON,
            fillColor: '#7fa89a',
            color: '#7fa89a'
          }
        ].forEach((boundary) => {
          map.addSource(
            `${boundary.id}-boundary`,
            {
              type: 'geojson',
              data: boundary.data
            }
          );

          map.addLayer({
            id: `${boundary.id}-boundary-fill`,
            type: 'fill',
            source: `${boundary.id}-boundary`,
            layout: {
              visibility: 'none'
            },
            paint: {
              'fill-color': boundary.fillColor,
              'fill-opacity': 0.045
            }
          });

          map.addLayer({
            id: `${boundary.id}-boundary-outline`,
            type: 'line',
            source: `${boundary.id}-boundary`,
            layout: {
              visibility: 'none',
              'line-cap': 'round',
              'line-join': 'round'
            },
            paint: {
              'line-color': boundary.color,
              'line-width': [
                'interpolate',
                ['linear'],
                ['zoom'],
                3,
                1.8,
                6,
                2.8,
                10,
                4
              ],
              'line-opacity': 0.82
            }
          });
        });
      }
      catch (error) {
        console.warn(
          'Ladakh or Arunachal boundary unavailable:',
          error
        );
      }


      let routeResponse;
      try {
        routeResponse = await fetch(ISPUR_DARCHA_ROUTE_URL);
      } catch (error) {
        throw error;
      }


      if (
        !routeResponse.ok
      ) {
        throw new Error(
          `Could not load route: ${routeResponse.status}`
        );

      }


      let routeGeoJSON;
      try {
        routeGeoJSON = await routeResponse.json();
      } catch (error) {
        throw error;
      }

      prepareRouteCoordinates(
        routeGeoJSON
      );


      map.addSource(

        'gaddi-route',

        {

          type:
            'geojson',

          data:
            routeGeoJSON,

          lineMetrics:
            true

        }

      );


      // ======================================================
      // ROUTE BASE
      // ======================================================

      map.addLayer({

        id:
          'migration-route-base',

        type:
          'line',

        source:
          'gaddi-route',

        layout: {

          'line-cap':
            'round',

          'line-join':
            'round',

          visibility:
            'none'

        },

        paint: {

          'line-color':
            'rgba(222, 190, 126, 0.48)',

          'line-width': [

            'interpolate',
            ['linear'],
            ['zoom'],

            8,
            1.2,

            11,
            2.2,

            14,
            3.5

          ],

          'line-opacity':
            0.72

        }

      });


      const flockElement = document.createElement('div');

      flockElement.className = 'flock-marker';
      flockElement.setAttribute('role', 'img');
      flockElement.setAttribute(
        'aria-label',
        'The moving flock on the Gaddi migration route'
      );
      flockElement.innerHTML = `
        <img
          class="flock-sheep flock-sheep-back"
          src="/data/images/sheep.svg"
          alt=""
          aria-hidden="true"
        >
        <img
          class="flock-sheep flock-sheep-middle"
          src="/data/images/sheep.svg"
          alt=""
          aria-hidden="true"
        >
        <img
          class="flock-sheep flock-sheep-front"
          src="/data/images/sheep.svg"
          alt=""
          aria-hidden="true"
        >
      `;

      flockMarker = new maplibregl.Marker({
        element: flockElement,
        anchor: 'center'
      })
        .setLngLat(
          getRouteCoordinate(routeStartProgress)
          || STORY[1].center
        )
        .addTo(map);

      flockMarker.getElement().style.display = 'none';


      // ======================================================
      // ROUTE CASING
      // ======================================================

      map.addLayer({

        id:
          'migration-route-casing',

        type:
          'line',

        source:
          'gaddi-route',

        layout: {

          'line-cap':
            'round',

          'line-join':
            'round',

          visibility:
            'none'

        },

        paint: {

          'line-color':
            'rgba(28, 22, 16, 0.72)',

          'line-width': [

            'interpolate',
            ['linear'],
            ['zoom'],

            8,
            2.5,

            11,
            4.5,

            14,
            7

          ],

          'line-opacity':
            0.78

        }

      });


      // ======================================================
      // ISPUR-DARCHA ROUTE (SUPPLEMENTAL)
      // ======================================================

      try {
        const ispurDarchaResponse = await fetch(
          ISPUR_DARCHA_ROUTE_URL
        );

        if (!ispurDarchaResponse.ok) {
          throw new Error(
            `Could not load Ispur-Darcha route: ${ispurDarchaResponse.status}`
          );
        }

        const ispurDarchaGeoJSON =
          await ispurDarchaResponse.json();

        map.addSource(
          'ispur-darcha-route',
          {
            type: 'geojson',
            data: ispurDarchaGeoJSON
          }
        );

        map.addLayer({
          id: 'ispur-darcha-route-casing',
          type: 'line',
          source: 'ispur-darcha-route',
          layout: {
            'line-cap': 'round',
            'line-join': 'round',
            visibility: 'none'
          },
          paint: {
            'line-color': 'rgba(28, 22, 16, 0.68)',
            'line-width': [
              'interpolate',
              ['linear'],
              ['zoom'],
              8,
              2.2,
              11,
              4,
              14,
              6.2
            ],
            'line-opacity': 0.75
          }
        });

        map.addLayer({
          id: 'ispur-darcha-route',
          type: 'line',
          source: 'ispur-darcha-route',
          layout: {
            'line-cap': 'round',
            'line-join': 'round',
            visibility: 'none'
          },
          paint: {
            'line-color': '#8fa66f',
            'line-width': [
              'interpolate',
              ['linear'],
              ['zoom'],
              8,
              1.3,
              11,
              2.5,
              14,
              4
            ],
            'line-opacity': 0.92
          }
        });
      }
      catch (error) {
        console.warn(
          'Supplemental Ispur-Darcha route unavailable:',
          error
        );
      }


      // ======================================================
      // ROUTE
      // ======================================================

      map.addLayer({

        id:
          'migration-route',

        type:
          'line',

        source:
          'gaddi-route',

        layout: {

          'line-cap':
            'round',

          'line-join':
            'round',

          visibility:
            'none'

        },

        paint: {

          'line-width': [

            'interpolate',
            ['linear'],
            ['zoom'],

            8,
            1.6,

            11,
            2.8,

            14,
            4.5

          ],

          'line-opacity':
            1,

          'line-gradient': [

            'interpolate',

            ['linear'],

            ['line-progress'],

            0,
            '#e8ad4f',

            1,
            'rgba(91, 76, 56, 0)'

          ]

        }

      });


      // ======================================================
      // ROUTE HIGHLIGHT
      // ======================================================

      map.addLayer({

        id:
          'migration-route-highlight',

        type:
          'line',

        source:
          'gaddi-route',

        layout: {

          'line-cap':
            'round',

          'line-join':
            'round',

          visibility:
            'none'

        },

        paint: {

          'line-width': [

            'interpolate',
            ['linear'],
            ['zoom'],

            8,
            0.7,

            11,
            1.1,

            14,
            1.7

          ],

          'line-opacity':
            0.9,

          'line-gradient': [

            'interpolate',
            ['linear'],
            ['line-progress'],
            0,
            'rgba(255, 238, 181, 0)',
            1,
            'rgba(255, 238, 181, 0)'

          ]

        }

      });


      // ======================================================
      // POINTS
      // ======================================================

      const riversResponse =
        await fetch(
          RIVERS_URL
        );

      if (
        !riversResponse.ok
      ) {

        throw new Error(
          `Could not load rivers: ${riversResponse.status}`
        );

      }

      const riversGeoJSON =
        await riversResponse.json();

      const tandiRivers = {
        type:
          'FeatureCollection',
        features:
          riversGeoJSON.features
            .filter(
              (feature) =>
                coordinatesTouchBounds(
                  feature.geometry.coordinates,
                  TANDI_RIVER_BOUNDS
                )
            )
            .map(
              (feature) => ({
                ...feature,
                geometry: {
                  ...feature.geometry,
                  coordinates:
                    stripRiverElevation(
                      feature.geometry.coordinates
                    )
                }
              })
            )
      };

      map.addSource(
        'tandi-rivers',
        {
          type:
            'geojson',
          data:
            tandiRivers,
          lineMetrics:
            true
        }
      );

      map.addLayer({

        id:
          'tandi-river-shadow',

        type:
          'line',

        source:
          'tandi-rivers',

        layout: {
          visibility:
            'none',
          'line-cap':
            'round',
          'line-join':
            'round'
        },

        paint: {
          'line-color':
            'rgba(20, 53, 66, 0.72)',
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            10,
            4,
            13,
            10,
            16,
            18
          ],
          'line-opacity':
            0.9,
          'line-opacity-transition': {
            duration:
              850
          }
        }

      });

      map.addLayer({

        id:
          'tandi-river-water',

        type:
          'line',

        source:
          'tandi-rivers',

        layout: {
          visibility:
            'none',
          'line-cap':
            'round',
          'line-join':
            'round'
        },

        paint: {
          'line-color':
            '#3d9bb2',
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            10,
            2,
            13,
            6,
            16,
            12
          ],
          'line-opacity':
            0.88,
          'line-opacity-transition': {
            duration:
              850
          }
        }

      });

      map.addLayer({

        id:
          'tandi-river-flow',

        type:
          'line',

        source:
          'tandi-rivers',

        layout: {
          visibility:
            'none',
          'line-cap':
            'round',
          'line-join':
            'round'
        },

        paint: {
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            10,
            0.7,
            13,
            1.5,
            16,
            3
          ],
          'line-opacity':
            0.9,
          'line-opacity-transition': {
            duration:
              850
          },
          'line-gradient': [
            'interpolate',
            ['linear'],
            ['line-progress'],
            0,
            'rgba(195, 245, 251, 0.1)',
            1,
            'rgba(195, 245, 251, 0.1)'
          ]
        }

      });

      const animateRiverFlow =
        (now) => {

          if (
            map.getLayer(
              'tandi-river-flow'
            )
          ) {

            const phase =
              (now % 2200)
              / 2200
              * 0.78;

            map.setPaintProperty(
              'tandi-river-flow',
              'line-gradient',
              [
                'interpolate',
                ['linear'],
                ['line-progress'],
                0,
                'rgba(195, 245, 251, 0.08)',
                phase,
                'rgba(195, 245, 251, 0.08)',
                phase + 0.08,
                'rgba(225, 255, 255, 0.88)',
                phase + 0.16,
                'rgba(195, 245, 251, 0.08)',
                1,
                'rgba(195, 245, 251, 0.08)'
              ]
            );

          }

          riverAnimationFrame =
            requestAnimationFrame(
              animateRiverFlow
            );

        };

      riverAnimationFrame =
        requestAnimationFrame(
          animateRiverFlow
        );

      const pointsResponse =
        await fetch(
          POINTS_URL
        );


      if (
        !pointsResponse.ok
      ) {

        throw new Error(
          `Could not load points: ${pointsResponse.status}`
        );

      }


      const pointsGeoJSON =
        await pointsResponse.json();

      const toTitleCase = (value) =>
        String(value || '')
          .toLowerCase()
          .replace(/\b\w/g, (letter) => letter.toUpperCase());


      pointsGeoJSON
        .features
        .forEach(
          (feature) => {

            feature.properties =
              feature.properties
              ||
              {};


            const name = toTitleCase(
              feature.properties['Local Na_1']
              || 'Route stop'
            );


            feature.properties.story_name =
              name;

            const pointName =
              String(name).trim().toLowerCase();

            feature.properties.story_point_color =
              pointName === 'darcha'
                ? '#f18700'
                : [
                    'ispur',
                    'ambota',
                    'shiv bari'
                  ].includes(pointName)
                  ? '#55aadd'
                  : '#ffffff';


            const normalised =
              pointName;


            if (
              normalised ===
              'bharmour'
            ) {

              feature.properties.story_type =
                'home';

            }


            else if (
              normalised ===
              'darcha'
            ) {

              feature.properties.story_type =
                'destination';

            }


            else {

              feature.properties.story_type =
                'stop';

            }

          }
        );


      map.addSource(

        'story-points',

        {

          type:
            'geojson',

          data:
            pointsGeoJSON

        }

      );

      const endpointConnectorFeatures = ['ambota', 'ispur']
        .map((chapterId) => {
          const chapter = STORY.find(
            (storyChapter) => storyChapter.id === chapterId
          );
          const pointFeature = pointsGeoJSON.features.find(
            (feature) => String(feature.properties?.story_name)
              .trim()
              .toLowerCase()
              === chapterId.replace('-', ' ')
          );
          const routeProgress = chapter?.routeStop
            ? getRouteProgressForCoordinate(chapter.routeStop)
            : null;
          const routeCoordinate = Number.isFinite(routeProgress)
            ? getRouteCoordinate(routeProgress)
            : null;
          const pointCoordinate = pointFeature?.geometry?.coordinates;

          if (
            !routeCoordinate
            || !Array.isArray(pointCoordinate)
          ) {
            return null;
          }

          return {
            type: 'Feature',
            properties: { chapterId },
            geometry: {
              type: 'LineString',
              coordinates: [routeCoordinate, pointCoordinate]
            }
          };
        })
        .filter(Boolean);

      map.addSource(
        'migration-route-endpoint-connectors',
        {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: endpointConnectorFeatures
          }
        }
      );

      map.addLayer({
        id: 'migration-route-endpoint-connectors',
        type: 'line',
        source: 'migration-route-endpoint-connectors',
        layout: {
          visibility: 'none',
          'line-cap': 'round',
          'line-join': 'round'
        },
        paint: {
          'line-color': '#55aadd',
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            8,
            1.6,
            11,
            2.8,
            14,
            4.5
          ],
          'line-opacity': 0.95
        }
      });


      // ======================================================
      // POINT SYMBOLS
      // ======================================================

      map.addLayer({

        id:
          'route-points',

        type:
          'symbol',

        source:
          'story-points',

        filter: [
          'all',
          ['!=', ['get', 'story_name'], 'Lagru'],
          ['!=', ['get', 'story_name'], 'Kalapani']
        ],

        layout: {

          visibility:
            'none',

          'text-field': [

            'match',

            [
              'get',
              'story_type'
            ],

            'home',
            '△',

            'destination',
            '◇',

            '●'

          ],

          'text-size': [

            'match',

            [
              'get',
              'story_type'
            ],

            'stop',
            13,

            19

          ],

          'text-allow-overlap':
            true,

          'text-ignore-placement':
            true

        },

        paint: {

          'text-color': [
            'coalesce',
            ['get', 'story_point_color'],
            '#ffffff'
          ],

          'text-halo-color':
            'rgba(0, 0, 0, 0)',

          'text-halo-width': 0

        }

      });


      // ======================================================
      // SHEARING LOCATION
      // ======================================================

      const shearingResponse =
        await fetch(
          SHEARING_URL
        );

      if (
        !shearingResponse.ok
      ) {

        throw new Error(
          `Could not load shearing locations: ${shearingResponse.status}`
        );

      }

      const shearingGeoJSON =
        await shearingResponse.json();

      shearingGeoJSON.features =
        shearingGeoJSON.features
          .filter(
            (feature) =>
              feature.properties?.Name ===
              'Bharmour'
          )
          .map(
            (feature) => ({
              ...feature,
              geometry: {
                ...feature.geometry,
                coordinates:
                  utm43ToWgs84(
                    feature.geometry.coordinates[0],
                    feature.geometry.coordinates[1]
                  )
              }
            })
          );

      map.addSource(
        'shearing-sites',
        {
          type:
            'geojson',
          data:
            shearingGeoJSON
        }
      );

      map.addLayer({

        id:
          'shearing-location',

        type:
          'symbol',

        source:
          'shearing-sites',

        layout: {

          visibility:
            'none',

          'text-field':
            '✂  Shearing',

          'text-font': [
            'Nunito Sans Medium'
          ],

          'text-size':
            14,

          'text-offset': [
            2.2,
            0
          ],

          'text-anchor':
            'left',

          'text-allow-overlap':
            true,

          'text-ignore-placement':
            true

        },

        paint: {

          'text-color':
            '#F2EBDD',

          'text-halo-color':
            'rgba(35, 32, 28, 0.88)',

          'text-halo-width':
            1.25

        }

      });


      // ======================================================
      // LABELS
      // ======================================================

      map.addLayer({

        id:
          'route-labels',

        type:
          'symbol',

        source:
          'story-points',

        filter: [
          'all',
          ['!=', ['get', 'story_name'], 'Lagru'],
          ['!=', ['get', 'story_name'], 'Kalapani']
        ],

        layout: {

          visibility:
            'none',

          'text-field': [
            'get',
            'story_name'
          ],

          'text-font': [
            'Nunito Sans Medium'
          ],

          'text-size':
            14,

          'text-offset': [
            0,
            1.55
          ],

          'text-anchor':
            'top',

          'text-allow-overlap':
            false

        },

        paint: {

          'text-color':
            '#F2EBDD',

          'text-halo-color':
            'rgba(35, 32, 28, 0.88)',

          'text-halo-width':
            1.25

        }

      });


      // ======================================================
      // INDIVIDUAL LADAKH ROUTE POINTS
      // ======================================================

      try {
        const individualLadakhResponse = await fetch(
          INDIVIDUAL_LADAKH_POINTS_URL
        );

        if (!individualLadakhResponse.ok) {
          throw new Error(
            `Could not load individual Ladakh route: ${individualLadakhResponse.status}`
          );
        }

        const individualLadakhGeoJSON =
          await individualLadakhResponse.json();

        individualLadakhGeoJSON.features =
          individualLadakhGeoJSON.features.map(
            (feature) => ({
              ...feature,
              properties: {
                ...(feature.properties || {}),
                'Local Name': toTitleCase(
                  feature.properties?.['Local Name']
                  || feature.properties?.['Point No.']
                  || 'Ladakh route point'
                )
              }
            })
          );

        map.addSource(
          'individual-ladakh-route',
          {
            type: 'geojson',
            data: individualLadakhGeoJSON
          }
        );

        map.addLayer({
          id: 'individual-ladakh-points',
          type: 'circle',
          source: 'individual-ladakh-route',
          layout: {
            visibility: 'none'
          },
          paint: {
            'circle-radius': [
              'interpolate',
              ['linear'],
              ['zoom'],
              8,
              4,
              11,
              5.5,
              14,
              7
            ],
            'circle-color': '#c58a62',
            'circle-stroke-color': 'rgba(20, 17, 13, 0.92)',
            'circle-stroke-width': 1.5,
            'circle-opacity': 0.94
          }
        });

        map.addLayer({
          id: 'individual-ladakh-labels',
          type: 'symbol',
          source: 'individual-ladakh-route',
          layout: {
            visibility: 'none',
            'text-font': [
              'Nunito Sans Medium'
            ],
            'text-field': [
              'coalesce',
              ['get', 'Local Name'],
              ['get', 'Point No.'],
              'Ladakh route point'
            ],
            'text-size': 11,
            'text-offset': [0, 1.25],
            'text-anchor': 'top',
            'text-allow-overlap': false
          },
          paint: {
            'text-color': '#F2EBDD',
            'text-halo-color': 'rgba(35, 32, 28, 0.88)',
            'text-halo-width': 1.25
          }
        });
      }
      catch (error) {
        console.warn(
          'Individual Ladakh route unavailable:',
          error
        );
      }


      // ======================================================
      // LADAKH STORY ROUTE AND POINTS
      // ======================================================

      try {
        const [ladakhRouteResponse, ladakhPointsResponse] =
          await Promise.all([
            fetch(LADAKH_ROUTE_URL),
            fetch(LADAKH_STORY_POINTS_URL)
          ]);

        if (
          !ladakhRouteResponse.ok
          || !ladakhPointsResponse.ok
        ) {
          throw new Error(
            'Could not load Ladakh story route or points.'
          );
        }

        const [ladakhRouteGeoJSON, ladakhPointsGeoJSON] =
          await Promise.all([
            ladakhRouteResponse.json(),
            ladakhPointsResponse.json()
          ]);

        prepareLadakhRouteCoordinates(
          ladakhRouteGeoJSON
        );

        ladakhPointsGeoJSON.features.forEach(
          (feature) => {
            feature.properties = feature.properties || {};
            const type = String(
              feature.properties.Type || ''
            ).toLowerCase();

            feature.properties.story_type =
              type === 'home village'
                ? 'home'
                : type === 'pasture'
                  ? 'destination'
                  : 'stop';
          }
        );

        map.addSource(
          'ladakh-story-route',
          {
            type: 'geojson',
            data: ladakhRouteGeoJSON,
            lineMetrics: true
          }
        );

        map.addLayer({
          id: 'ladakh-route-casing',
          type: 'line',
          source: 'ladakh-story-route',
          layout: {
            visibility: 'none',
            'line-cap': 'round',
            'line-join': 'round'
          },
          paint: {
            'line-color': 'rgba(22, 28, 25, 0.88)',
            'line-width': [
              'interpolate',
              ['linear'],
              ['zoom'],
              5,
              3.5,
              10,
              6,
              14,
              9
            ],
            'line-opacity': 0.92
          }
        });

        map.addLayer({
          id: 'ladakh-route',
          type: 'line',
          source: 'ladakh-story-route',
          layout: {
            visibility: 'none',
            'line-cap': 'round',
            'line-join': 'round'
          },
          paint: {
            'line-color': 'rgba(0, 0, 0, 0)',
            'line-gradient': [
              'interpolate',
              ['linear'],
              ['line-progress'],
              0,
              'rgba(91, 76, 56, 0)',
              1,
              'rgba(91, 76, 56, 0)'
            ],
            'line-width': [
              'interpolate',
              ['linear'],
              ['zoom'],
              5,
              1.5,
              10,
              3,
              14,
              5
            ],
            'line-opacity': 0.92
          }
        });

        map.addSource(
          'ladakh-story-points',
          {
            type: 'geojson',
            data: ladakhPointsGeoJSON
          }
        );

        ladakhPointsGeoJSON.features.forEach(
          (feature) => {
            if (feature.properties?.Name) {
              feature.properties.Name = toTitleCase(
                feature.properties.Name
              );
            }
          }
        );

        map.addLayer({
          id: 'ladakh-route-points',
          type: 'symbol',
          source: 'ladakh-story-points',
          layout: {
            visibility: 'none',
            'text-field': [
              'match',
              ['get', 'story_type'],
              'home',
              '△',
              'destination',
              '●',
              '●'
            ],
            'text-size': [
              'match',
              ['get', 'story_type'],
              'stop',
              13,
              19
            ],
            'text-allow-overlap': true,
            'text-ignore-placement': true
          },
          paint: {
            'text-color': '#ffffff',
            'text-halo-color': 'rgba(0, 0, 0, 0)',
            'text-halo-width': 0
          }
        });

        map.addLayer({
          id: 'ladakh-route-labels',
          type: 'symbol',
          source: 'ladakh-story-points',
          layout: {
            visibility: 'none',
            'text-field': [
              'coalesce',
              ['get', 'Name'],
              'Ladakh route point'
            ],
            'text-size': 11,
            'text-offset': [0, 1.25],
            'text-anchor': 'top',
            'text-allow-overlap': false
          },
          paint: {
            'text-color': '#f0d0b5',
            'text-halo-color': 'rgba(15, 15, 12, 0.92)',
            'text-halo-width': 1.5
          }
        });
      }
      catch (error) {
        console.warn(
          'Ladakh story route unavailable:',
          error
        );
      }


      // ======================================================
      // ARUNACHAL STORY ROUTE AND POINTS
      // ======================================================

      try {
        const [arunachalRouteResponse, arunachalPointsResponse] =
          await Promise.all([
            fetch(ARUNACHAL_ROUTE_URL),
            fetch(ARUNACHAL_STORY_POINTS_URL)
          ]);

        if (
          !arunachalRouteResponse.ok
          || !arunachalPointsResponse.ok
        ) {
          throw new Error(
            'Could not load Arunachal route or points.'
          );
        }

        const [arunachalRouteGeoJSON, arunachalPointsGeoJSON] =
          await Promise.all([
            arunachalRouteResponse.json(),
            arunachalPointsResponse.json()
          ]);

        const chronologicalArunachalRoute =
          prepareArunachalRouteCoordinates(
            arunachalRouteGeoJSON,
            arunachalPointsGeoJSON
          );

        arunachalPointsGeoJSON.features.forEach(
          (feature) => {
            feature.properties = feature.properties || {};
            const type = String(
              feature.properties.Type || ''
            ).toLowerCase();
            feature.properties.story_type =
              type === 'home village'
                ? 'home'
                : type === 'pasture'
                  ? 'destination'
                  : 'stop';
            feature.properties.story_name = toTitleCase(
              feature.properties.Name || 'Route point'
            );
          }
        );

        map.addSource(
          'arunachal-story-route',
          {
            type: 'geojson',
            data: chronologicalArunachalRoute,
            lineMetrics: true
          }
        );

        map.addLayer({
          id: 'arunachal-route',
          type: 'line',
          source: 'arunachal-story-route',
          layout: {
            visibility: 'none',
            'line-cap': 'round',
            'line-join': 'round'
          },
          paint: {
            'line-color': '#f18700',
            'line-gradient': [
              'interpolate',
              ['linear'],
              ['line-progress'],
              0,
              'rgba(91, 76, 56, 0)',
              1,
              'rgba(91, 76, 56, 0)'
            ],
            'line-width': [
              'interpolate',
              ['linear'],
              ['zoom'],
              5,
              1.5,
              10,
              3,
              14,
              5
            ],
            'line-opacity': 0.92
          }
        });

        map.addSource(
          'arunachal-story-points',
          {
            type: 'geojson',
            data: arunachalPointsGeoJSON
          }
        );

        map.addLayer({
          id: 'arunachal-route-points',
          type: 'symbol',
          source: 'arunachal-story-points',
          layout: {
            visibility: 'none',
            'text-field': [
              'match',
              ['get', 'story_type'],
              'home',
              '△',
              'destination',
              '●',
              '●'
            ],
            'text-size': [
              'match',
              ['get', 'story_type'],
              'stop',
              13,
              19
            ],
            'text-allow-overlap': true,
            'text-ignore-placement': true
          },
          paint: {
            'text-color': '#ffffff',
            'text-halo-color': 'rgba(0, 0, 0, 0)',
            'text-halo-width': 0
          }
        });

        map.addLayer({
          id: 'arunachal-route-labels',
          type: 'symbol',
          source: 'arunachal-story-points',
          layout: {
            visibility: 'none',
            'text-field': ['get', 'story_name'],
            'text-size': 11,
            'text-offset': [0, 1.25],
            'text-anchor': 'top',
            'text-allow-overlap': false
          },
          paint: {
            'text-color': '#f5f1e8',
            'text-halo-color': 'rgba(15, 15, 12, 0.92)',
            'text-halo-width': 1.5
          }
        });
      }
      catch (error) {
        console.warn(
          'Arunachal story route unavailable:',
          error
        );
      }


      // ======================================================
      // CULTURAL AND ECOLOGICAL CONTEXT
      // ======================================================

      const [
        templeResponse,
        sanctuaryResponse
      ] = await Promise.all([

        fetch(
          TEMPLE_URL
        ),

        fetch(
          SANCTUARY_URL
        )

      ]);


      if (
        !templeResponse.ok
        ||
        !sanctuaryResponse.ok
      ) {

        throw new Error(
          'Could not load cultural or ecological context data.'
        );

      }


      const templeGeoJSON =
        await templeResponse.json();

      const sanctuaryGeoJSON =
        await sanctuaryResponse.json();


      map.addSource(
        'cultural-site',
        {
          type:
            'geojson',
          data:
            templeGeoJSON
        }
      );


      map.addLayer({

        id:
          'temple-halo',

        type:
          'circle',

        source:
          'cultural-site',

        layout: {
          visibility:
            'none'
        },

        paint: {
          'circle-radius': 12,
          'circle-color':
            'rgba(244, 194, 91, 0.22)',
          'circle-stroke-width': 1,
          'circle-stroke-color':
            'rgba(244, 194, 91, 0.5)'
        }

      });


      map.addLayer({

        id:
          'temple-point',

        type:
          'circle',

        source:
          'cultural-site',

        layout: {
          visibility:
            'none'
        },

        paint: {
          'circle-radius': 5,
          'circle-color':
            '#f4c25b',
          'circle-stroke-width': 2,
          'circle-stroke-color':
            '#2b2117'
        }

      });


      map.addSource(
        'kugti-sanctuary',
        {
          type:
            'geojson',
          data:
            sanctuaryGeoJSON
        }
      );


      map.addLayer({

        id:
          'kugti-sanctuary-fill',

        type:
          'fill',

        source:
          'kugti-sanctuary',

        layout: {
          visibility:
            'none'
        },

        paint: {
          'fill-color':
            '#65BFA5', //previous: #7c9b72
          'fill-opacity':
            0.18
        }

      });


      map.addLayer({

        id:
          'kugti-sanctuary-outline',

        type:
          'line',

        source:
          'kugti-sanctuary',

        layout: {
          visibility:
            'none',
          'line-cap':
            'round',
          'line-join':
            'round'
        },

        paint: {
          'line-color':
            '#8BD6C3', //previous: 9ab88b
          'line-width': 1.5,
          'line-opacity':
            0.8,
          'line-dasharray': [
            2,
            1.5
          ]
        }

      });


      map.moveLayer(
        'kugti-sanctuary-fill',
        'migration-route-casing'
      );

      map.moveLayer(
        'kugti-sanctuary-outline',
        'migration-route-casing'
      );


      const templeElement =
        document.createElement('div');

      const templeCoordinate = [
        76.73414143160518,
        32.4793322013462
      ];
      const templeRouteProgress =
        getRouteProgressForCoordinate(templeCoordinate);
      const snappedTempleCoordinate =
        Number.isFinite(templeRouteProgress)
          ? getRouteCoordinate(templeRouteProgress)
          : templeCoordinate;

      templeElement.className =
        'context-marker temple-marker';
      templeElement.style.display = 'none';

      templeElement.innerHTML = `
        <span class="context-marker-symbol">●</span>
        <span class="context-marker-label">Kartik Swami Temple</span>
      `;

      templeMarker = new maplibregl.Marker({
        element:
          templeElement,
        anchor:
          'bottom-left'
        })
        .setLngLat([
          ...(snappedTempleCoordinate || templeCoordinate)
        ])
        .addTo(map);


      const sanctuaryLabelElement =
        document.createElement('div');

      sanctuaryLabelElement.className =
        'context-marker sanctuary-label-marker';
      sanctuaryLabelElement.style.display = 'none';

      sanctuaryLabelElement.textContent =
        'Kugti Wildlife Sanctuary';

      sanctuaryLabelMarker = new maplibregl.Marker({
        element:
          sanctuaryLabelElement,
        anchor:
          'center'
      })
        .setLngLat([
          76.72,
          32.42
        ])
        .addTo(map);


      // ======================================================
      // ATLAS HOME
      // ======================================================

      map.jumpTo({

        center:
          ATLAS_CAMERA.center,

        zoom:
          ATLAS_CAMERA.zoom,

        pitch:
          ATLAS_CAMERA.pitch,

        bearing:
          ATLAS_CAMERA.bearing

      });


      createCaseStudyMarkers();


      updateMapVisibility();


      storyReady =
        true;

      if (pendingCaseStudy) {
        const queuedCaseStudy = pendingCaseStudy;
        pendingCaseStudy = null;
        enterStateCaseStudy(queuedCaseStudy);
      }


      console.log(
        'Pastoralism Atlas ready.'
      );

    }


    catch (
      error
    ) {

      console.error(
        'Error loading Pastoralism Atlas:',
        error
      );

    }

  }

);


// ============================================================
// MAP ERRORS
// ============================================================

map.on(

  'error',

  (event) => {

    console.error(
      'MapLibre error:',
      event.error
    );

  }

);
