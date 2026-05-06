import React, { createContext, useContext, useState } from 'react';

const ModelContext = createContext();

export const ModelProvider = ({ children }) => {
  const [activeModel, setActiveModel] = useState({
    model_id: 'ds-123',
    accuracy: 0.92,
    bpmn_xml: `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_1" isExecutable="false">
    <bpmn:startEvent id="StartEvent_1" name="Start">
      <bpmn:outgoing>Flow_1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:task id="Task_1" name="Register Patient">
      <bpmn:incoming>Flow_1</bpmn:incoming>
      <bpmn:outgoing>Flow_2</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="Task_1" />
    <bpmn:task id="Task_2" name="Triage">
      <bpmn:incoming>Flow_2</bpmn:incoming>
      <bpmn:outgoing>Flow_3</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="Task_2" />
    <bpmn:endEvent id="EndEvent_1" name="End">
      <bpmn:incoming>Flow_3</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_3" sourceRef="Task_2" targetRef="EndEvent_1" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_1">
      <bpmndi:BPMNShape id="_BPMNShape_StartEvent_2" bpmnElement="StartEvent_1">
        <dc:Bounds x="173" y="102" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_1_di" bpmnElement="Task_1">
        <dc:Bounds x="260" y="80" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1">
        <di:waypoint x="209" y="120" />
        <di:waypoint x="260" y="120" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="Task_2_di" bpmnElement="Task_2">
        <dc:Bounds x="420" y="80" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2">
        <di:waypoint x="360" y="120" />
        <di:waypoint x="420" y="120" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EndEvent_1">
        <dc:Bounds x="582" y="102" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3">
        <di:waypoint x="520" y="120" />
        <di:waypoint x="582" y="120" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`
  });

  const complexModels = {
    'ds-123': {
      model_id: 'ds-123',
      accuracy: 0.89,
      bpmn_xml: `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Hospital_Billing" isExecutable="false">
    <bpmn:startEvent id="Start_Billing" name="Bill Created">
      <bpmn:outgoing>F1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:task id="T1" name="Register Patient">
      <bpmn:incoming>F1</bpmn:incoming>
      <bpmn:outgoing>F2</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="F1" sourceRef="Start_Billing" targetRef="T1" />
    <bpmn:exclusiveGateway id="G1" name="Insurance Type?">
      <bpmn:incoming>F2</bpmn:incoming>
      <bpmn:outgoing>F3</bpmn:outgoing>
      <bpmn:outgoing>F4</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:sequenceFlow id="F2" sourceRef="T1" targetRef="G1" />
    <bpmn:task id="T2" name="Verify Private Insurance">
      <bpmn:incoming>F3</bpmn:incoming>
      <bpmn:outgoing>F5</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="F3" name="Private" sourceRef="G1" targetRef="T2" />
    <bpmn:task id="T3" name="Verify Public Insurance">
      <bpmn:incoming>F4</bpmn:incoming>
      <bpmn:outgoing>F6</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="F4" name="Public" sourceRef="G1" targetRef="T3" />
    <bpmn:exclusiveGateway id="G2">
      <bpmn:incoming>F5</bpmn:incoming>
      <bpmn:incoming>F6</bpmn:incoming>
      <bpmn:outgoing>F7</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:sequenceFlow id="F5" sourceRef="T2" targetRef="G2" />
    <bpmn:sequenceFlow id="F6" sourceRef="T3" targetRef="G2" />
    <bpmn:parallelGateway id="G3">
      <bpmn:incoming>F7</bpmn:incoming>
      <bpmn:outgoing>F8</bpmn:outgoing>
      <bpmn:outgoing>F9</bpmn:outgoing>
    </bpmn:parallelGateway>
    <bpmn:sequenceFlow id="F7" sourceRef="G2" targetRef="G3" />
    <bpmn:task id="T4" name="Calculate Costs">
      <bpmn:incoming>F8</bpmn:incoming>
      <bpmn:outgoing>F10</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="F8" sourceRef="G3" targetRef="T4" />
    <bpmn:task id="T5" name="Assign Physician">
      <bpmn:incoming>F9</bpmn:incoming>
      <bpmn:outgoing>F11</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="F9" sourceRef="G3" targetRef="T5" />
    <bpmn:parallelGateway id="G4">
      <bpmn:incoming>F10</bpmn:incoming>
      <bpmn:incoming>F11</bpmn:incoming>
      <bpmn:outgoing>F12</bpmn:outgoing>
    </bpmn:parallelGateway>
    <bpmn:sequenceFlow id="F10" sourceRef="T4" targetRef="G4" />
    <bpmn:sequenceFlow id="F11" sourceRef="T5" targetRef="G4" />
    <bpmn:endEvent id="End_Billing" name="Billing Complete">
      <bpmn:incoming>F12</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="F12" sourceRef="G4" targetRef="End_Billing" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Hospital_Billing">
      <bpmndi:BPMNShape id="Start_di" bpmnElement="Start_Billing">
        <dc:Bounds x="150" y="100" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="T1_di" bpmnElement="T1">
        <dc:Bounds x="230" y="78" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F1_di" bpmnElement="F1">
        <di:waypoint x="186" y="118" />
        <di:waypoint x="230" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="G1_di" bpmnElement="G1" isMarkerVisible="true">
        <dc:Bounds x="380" y="93" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F2_di" bpmnElement="F2">
        <di:waypoint x="330" y="118" />
        <di:waypoint x="380" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="T2_di" bpmnElement="T2">
        <dc:Bounds x="480" y="10" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F3_di" bpmnElement="F3">
        <di:waypoint x="405" y="93" />
        <di:waypoint x="405" y="50" />
        <di:waypoint x="480" y="50" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="T3_di" bpmnElement="T3">
        <dc:Bounds x="480" y="160" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F4_di" bpmnElement="F4">
        <di:waypoint x="405" y="143" />
        <di:waypoint x="405" y="200" />
        <di:waypoint x="480" y="200" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="G2_di" bpmnElement="G2" isMarkerVisible="true">
        <dc:Bounds x="630" y="93" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F5_di" bpmnElement="F5">
        <di:waypoint x="580" y="50" />
        <di:waypoint x="655" y="50" />
        <di:waypoint x="655" y="93" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="F6_di" bpmnElement="F6">
        <di:waypoint x="580" y="200" />
        <di:waypoint x="655" y="200" />
        <di:waypoint x="655" y="143" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="G3_di" bpmnElement="G3">
        <dc:Bounds x="730" y="93" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F7_di" bpmnElement="F7">
        <di:waypoint x="680" y="118" />
        <di:waypoint x="730" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="T4_di" bpmnElement="T4">
        <dc:Bounds x="830" y="10" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F8_di" bpmnElement="F8">
        <di:waypoint x="755" y="93" />
        <di:waypoint x="755" y="50" />
        <di:waypoint x="830" y="50" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="T5_di" bpmnElement="T5">
        <dc:Bounds x="830" y="160" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F9_di" bpmnElement="F9">
        <di:waypoint x="755" y="143" />
        <di:waypoint x="755" y="200" />
        <di:waypoint x="830" y="200" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="G4_di" bpmnElement="G4">
        <dc:Bounds x="980" y="93" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F10_di" bpmnElement="F10">
        <di:waypoint x="930" y="50" />
        <di:waypoint x="1005" y="50" />
        <di:waypoint x="1005" y="93" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="F11_di" bpmnElement="F11">
        <di:waypoint x="930" y="200" />
        <di:waypoint x="1005" y="200" />
        <di:waypoint x="1005" y="143" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="End_di" bpmnElement="End_Billing">
        <dc:Bounds x="1080" y="100" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="F12_di" bpmnElement="F12">
        <di:waypoint x="1030" y="118" />
        <di:waypoint x="1080" y="118" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`
    },
    'ds-124': {
      model_id: 'ds-124',
      accuracy: 0.94,
      bpmn_xml: `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Procure_to_Pay" isExecutable="false">
    <bpmn:startEvent id="Start_P2P" name="Requirement Identified">
      <bpmn:outgoing>P1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:task id="PT1" name="Create Purchase Requisition">
      <bpmn:incoming>P1</bpmn:incoming>
      <bpmn:outgoing>P2</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="P1" sourceRef="Start_P2P" targetRef="PT1" />
    <bpmn:task id="PT2" name="Approve Requisition">
      <bpmn:incoming>P2</bpmn:incoming>
      <bpmn:outgoing>P3</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="P2" sourceRef="PT1" targetRef="PT2" />
    <bpmn:exclusiveGateway id="PG1" name="Approved?">
      <bpmn:incoming>P3</bpmn:incoming>
      <bpmn:outgoing>P4</bpmn:outgoing>
      <bpmn:outgoing>P5</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:sequenceFlow id="P3" sourceRef="PT2" targetRef="PG1" />
    <bpmn:task id="PT3" name="Modify Requisition">
      <bpmn:incoming>P4</bpmn:incoming>
      <bpmn:outgoing>P6</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="P4" name="Rejected" sourceRef="PG1" targetRef="PT3" />
    <bpmn:sequenceFlow id="P6" sourceRef="PT3" targetRef="PT2" />
    <bpmn:task id="PT4" name="Create Purchase Order">
      <bpmn:incoming>P5</bpmn:incoming>
      <bpmn:outgoing>P7</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="P5" name="Approved" sourceRef="PG1" targetRef="PT4" />
    <bpmn:parallelGateway id="PG2">
      <bpmn:incoming>P7</bpmn:incoming>
      <bpmn:outgoing>P8</bpmn:outgoing>
      <bpmn:outgoing>P9</bpmn:outgoing>
    </bpmn:parallelGateway>
    <bpmn:sequenceFlow id="P7" sourceRef="PT4" targetRef="PG2" />
    <bpmn:task id="PT5" name="Send PO to Vendor">
      <bpmn:incoming>P8</bpmn:incoming>
      <bpmn:outgoing>P10</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="P8" sourceRef="PG2" targetRef="PT5" />
    <bpmn:task id="PT6" name="Prepare Warehouse">
      <bpmn:incoming>P9</bpmn:incoming>
      <bpmn:outgoing>P11</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="P9" sourceRef="PG2" targetRef="PT6" />
    <bpmn:parallelGateway id="PG3">
      <bpmn:incoming>P10</bpmn:incoming>
      <bpmn:incoming>P11</bpmn:incoming>
      <bpmn:outgoing>P12</bpmn:outgoing>
    </bpmn:parallelGateway>
    <bpmn:sequenceFlow id="P10" sourceRef="PT5" targetRef="PG3" />
    <bpmn:sequenceFlow id="P11" sourceRef="PT6" targetRef="PG3" />
    <bpmn:task id="PT7" name="Receive Goods">
      <bpmn:incoming>P12</bpmn:incoming>
      <bpmn:outgoing>P13</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="P12" sourceRef="PG3" targetRef="PT7" />
    <bpmn:task id="PT8" name="Verify Invoice">
      <bpmn:incoming>P13</bpmn:incoming>
      <bpmn:outgoing>P14</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="P13" sourceRef="PT7" targetRef="PT8" />
    <bpmn:task id="PT9" name="Pay Vendor">
      <bpmn:incoming>P14</bpmn:incoming>
      <bpmn:outgoing>P15</bpmn:outgoing>
    </bpmn:task>
    <bpmn:sequenceFlow id="P14" sourceRef="PT8" targetRef="PT9" />
    <bpmn:endEvent id="End_P2P" name="Process Finished">
      <bpmn:incoming>P15</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="P15" sourceRef="PT9" targetRef="End_P2P" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Procure_to_Pay">
      <bpmndi:BPMNShape id="S_di" bpmnElement="Start_P2P">
        <dc:Bounds x="100" y="100" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="PT1_di" bpmnElement="PT1">
        <dc:Bounds x="180" y="78" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P1_di" bpmnElement="P1">
        <di:waypoint x="136" y="118" />
        <di:waypoint x="180" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PT2_di" bpmnElement="PT2">
        <dc:Bounds x="320" y="78" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P2_di" bpmnElement="P2">
        <di:waypoint x="280" y="118" />
        <di:waypoint x="320" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PG1_di" bpmnElement="PG1" isMarkerVisible="true">
        <dc:Bounds x="460" y="93" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P3_di" bpmnElement="P3">
        <di:waypoint x="420" y="118" />
        <di:waypoint x="460" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PT3_di" bpmnElement="PT3">
        <dc:Bounds x="435" y="200" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P4_di" bpmnElement="P4">
        <di:waypoint x="485" y="143" />
        <di:waypoint x="485" y="200" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="P6_di" bpmnElement="P6">
        <di:waypoint x="435" y="240" />
        <di:waypoint x="370" y="240" />
        <di:waypoint x="370" y="158" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PT4_di" bpmnElement="PT4">
        <dc:Bounds x="560" y="78" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P5_di" bpmnElement="P5">
        <di:waypoint x="510" y="118" />
        <di:waypoint x="560" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PG2_di" bpmnElement="PG2">
        <dc:Bounds x="700" y="93" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P7_di" bpmnElement="P7">
        <di:waypoint x="660" y="118" />
        <di:waypoint x="700" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PT5_di" bpmnElement="PT5">
        <dc:Bounds x="790" y="10" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P8_di" bpmnElement="P8">
        <di:waypoint x="725" y="93" />
        <di:waypoint x="725" y="50" />
        <di:waypoint x="790" y="50" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PT6_di" bpmnElement="PT6">
        <dc:Bounds x="790" y="160" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P9_di" bpmnElement="P9">
        <di:waypoint x="725" y="143" />
        <di:waypoint x="725" y="200" />
        <di:waypoint x="790" y="200" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PG3_di" bpmnElement="PG3">
        <dc:Bounds x="930" y="93" width="50" height="50" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P10_di" bpmnElement="P10">
        <di:waypoint x="890" y="50" />
        <di:waypoint x="955" y="50" />
        <di:waypoint x="955" y="93" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="P11_di" bpmnElement="P11">
        <di:waypoint x="890" y="200" />
        <di:waypoint x="955" y="200" />
        <di:waypoint x="955" y="143" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PT7_di" bpmnElement="PT7">
        <dc:Bounds x="1020" y="78" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P12_di" bpmnElement="P12">
        <di:waypoint x="980" y="118" />
        <di:waypoint x="1020" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PT8_di" bpmnElement="PT8">
        <dc:Bounds x="1160" y="78" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P13_di" bpmnElement="P13">
        <di:waypoint x="1120" y="118" />
        <di:waypoint x="1160" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="PT9_di" bpmnElement="PT9">
        <dc:Bounds x="1300" y="78" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P14_di" bpmnElement="P14">
        <di:waypoint x="1260" y="118" />
        <di:waypoint x="1300" y="118" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNShape id="E_di" bpmnElement="End_P2P">
        <dc:Bounds x="1440" y="100" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="P15_di" bpmnElement="P15">
        <di:waypoint x="1400" y="118" />
        <di:waypoint x="1440" y="118" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`
    }
  };

  const getModelByLogId = (logId) => {
    return complexModels[logId] || activeModel;
  };

  return (
    <ModelContext.Provider value={{ activeModel, setActiveModel, getModelByLogId }}>
      {children}
    </ModelContext.Provider>
  );
};

export const useModel = () => useContext(ModelContext);
