<!--
  Modified for Optoria by Tobias Schmidbauer.
  Copyright 2025 The Ray Optics Simulation authors and contributors

  Licensed under the Apache License, Version 2.0 (the "License");
  you may not use this file except in compliance with the License.
  You may obtain a copy of the License at

      http://www.apache.org/licenses/LICENSE-2.0

  Unless required by applicable law or agreed to in writing, software
  distributed under the License is distributed on an "AS IS" BASIS,
  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  See the License for the specific language governing permissions and
  limitations under the License.
-->

<template>
  <canvas id="canvasGrid" aria-hidden="true"></canvas>
  <canvas id="canvasBelowLight" aria-hidden="true"></canvas>
  <canvas id="canvasLight" aria-hidden="true" v-show="showCanvasLight"></canvas>
  <canvas id="canvasLightWebGL" aria-hidden="true" v-show="showCanvasLightWebGL"></canvas>
  <canvas id="canvasLightWebGPU" aria-hidden="true" v-show="showCanvasLightWebGPU"></canvas>
  <canvas id="canvasAboveLight" role="img" :aria-label="canvasLabel"></canvas>

  <!-- Coordinates entering popup -->
  <div id="xybox-container" style="display:none;">
    <span 
      class="xybox-info-icon" 
      v-tooltip-popover:popover="{ 
        content: $t('simulator:editor.coordinatesHint'), 
        trigger: 'click',
        placement: 'bottom',
        html: true 
      }"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-info-circle" viewBox="0 0 16 16">
        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
        <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
      </svg>
    </span>
    <input type="text" id="xybox" value="">
  </div>

  <!-- Object body hint popup (triggered on double-click/right-click on object body) -->
  <span id="object-body-hint-anchor" style="display:none;"></span>
</template>

<script>
/**
 * @module CanvasContainer
 * @description The Vue component for the container for the canvas layers and the coordinates entering popup. Rendering is done by the {@link Simulator} class (see there for the meaning of each canvas layer). Mouse events are only captured by the top-layered `canvasAboveLight` canvas, and is handled by the {@link Editor} class.
 */
import { computed, onMounted } from 'vue'
import { useSceneStore } from '../store/scene'
import { usePreferencesStore } from '../store/preferences'
import { useSimulationEngineState } from '../composables/useSimulationEngineState'
import { vTooltipPopover } from '../directives/tooltip-popover'
import i18next from 'i18next'
import { t } from '../optoria/state.js'

export default {
  name: 'CanvasContainer',
  directives: {
    'tooltip-popover': vTooltipPopover
  },
  setup() {
    const sceneStore = useSceneStore()
    const preferences = usePreferencesStore()
    const engineState = useSimulationEngineState()
    const isWebGpuEngine = computed(() =>
      engineState.activeEngineKind.value === 'webgpu'
    )
    const showCanvasLight = computed(() =>
      !isWebGpuEngine.value && sceneStore.colorMode.value === 'default'
    )
    const showCanvasLightWebGL = computed(() =>
      !isWebGpuEngine.value && sceneStore.colorMode.value !== 'default'
    )
    const showCanvasLightWebGPU = computed(() => isWebGpuEngine.value)

    // Text alternative for the stage: what is on it, in the current language.
    const canvasLabel = computed(() => {
      const list = sceneStore.state.objList || []
      if (!list.length) return t('Optik-Aufbau: die Fläche ist noch leer.', 'Optics setup: the stage is still empty.')
      const names = list.slice(0, 8).map(o => {
        const key = 'main:tools.' + o.type + '.title'
        return i18next.exists(key) ? i18next.t(key) : o.type
      })
      const more = list.length > 8 ? t(' und weitere', ' and more') : ''
      return t('Optik-Aufbau mit ' + list.length + (list.length === 1 ? ' Bauteil: ' : ' Bauteilen: '), 'Optics setup with ' + list.length + (list.length === 1 ? ' object: ' : ' objects: ')) + names.join(', ') + more + '.'
    })

    function resizeCanvas(canvas) {
      // Whole device pixels: a canvas that is a fraction of a pixel off is stretched by the browser and looks soft.
      const w = Math.round(window.innerWidth * (window.devicePixelRatio || 1));
      const h = Math.round(window.innerHeight * (window.devicePixelRatio || 1));
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
    }

    function onResize() {
      resizeCanvas(document.getElementById('canvasGrid'));
      resizeCanvas(document.getElementById('canvasBelowLight'));
      resizeCanvas(document.getElementById('canvasLight'));
      resizeCanvas(document.getElementById('canvasLightWebGL'));
      resizeCanvas(document.getElementById('canvasLightWebGPU'));
      resizeCanvas(document.getElementById('canvasAboveLight'));
      sceneStore.setViewportSize(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1);
    }

    // The pixel ratio changes without a resize when the window moves to another screen (e.g. the projector) or the page is zoomed on some browsers:
    // redraw at the new ratio, otherwise the old bitmap is stretched and blurry.
    let ratioQuery = null;
    function watchRatio() {
      ratioQuery?.removeEventListener('change', onRatio);
      ratioQuery = window.matchMedia?.('(resolution: ' + (window.devicePixelRatio || 1) + 'dppx)') || null;
      ratioQuery?.addEventListener('change', onRatio);
    }
    function onRatio() { onResize(); watchRatio(); }

    onMounted(() => {
      window.addEventListener('resize', onResize);
      onResize();
      watchRatio();
    });

    return {
      canvasLabel,
      showCanvasLight,
      showCanvasLightWebGL,
      showCanvasLightWebGPU,
    };
  },
};
</script>

<style scoped>
#canvasBelowLight {
  background-color: #000;
  position: absolute;
  width: 100%;
  height: 100%;
  margin: 0;
  z-index: -7;
}

#canvasGrid {
  background-color: transparent;
  position: absolute;
  width: 100%;
  height: 100%;
  margin: 0;
  z-index: -6;
}

#canvasLight {
  background-color: transparent;
  position: absolute;
  width: 100%;
  height: 100%;
  margin: 0;
  z-index: -5;
}

#canvasLightWebGL,
#canvasLightWebGPU {
  background-color: transparent;
  position: absolute;
  width: 100%;
  height: 100%;
  margin: 0;
  z-index: -5;
}

#canvasAboveLight {
  background-color: transparent;
  position: absolute;
  width: 100%;
  height: 100%;
  margin: 0;
  z-index: -4;
}

#xybox-container {
  position: absolute;
}

#xybox {
  background-color:rgba(0,0,0,0.5);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  color:white;
  border:none;
}

.xybox-info-icon {
  position: absolute;
  right: 100%;
  top: 50%;
  transform: translateY(-50%);
  margin-right: 4px;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  padding: 2px;
  border-radius: 3px;
}

.xybox-info-icon:hover {
  color: rgba(255, 255, 255, 1);
}

#object-body-hint-anchor {
  position: absolute;
  width: 40px;
  height: 40px;
  transform: translate(-50%, -50%);
  user-select: none;
  -webkit-user-select: none;
}

</style>
