---
title: "01 | Architecture and Design"
---

# ZDTE Engineering Reference: Architecture and Design

**Blueprint weight: 22% | Revision: 2026-12-13 | Status: documentation-researched, lab validation pending**

This chapter maps the 12 Architecture and Design objectives in the six-domain ZDTE blueprint supplied with the study guide. It uses original technical explanations and public Zscaler product documentation, not the study guide's explanatory prose. Product names, options and licensing can change. Examples use fictional infrastructure.

## Blueprint coverage

| Objective | Section |
|---|---|
| A01: Select GRE, IPsec, PAC or ZCC by user population and geography | 1 |
| A02: Global PAC deployment | 2 |
| A03: Forward traffic without Client Connector | 3 |
| A04: Allow/block ports and IP addresses | 4 |
| A05: Define application segments for authorized users | 5 |
| A06: Configure Application Discovery | 6 |
| A07: Size and place App Connectors for HA | 7 |
| A08: Implement least-privilege policies | 8 |
| A09: Verify least-privilege enforcement | 9 |
| A10: Bypass private access at known locations | 10 |
| A11: Use Y Engine / automated RCA | 11 |
| A12: Place ZDX probes to isolate fault domains | 12 |

## 1. ZIA connectivity models (A01)

### 1.1 Traffic path and interception point

```text
Network tunnel
Endpoint -- IP packets --> Site router/firewall == GRE/IPsec ==> ZIA edge --> Internet
Explicit proxy
Browser -- HTTP / CONNECT --> ZIA proxy --> Destination
Client Connector
Endpoint app --> ZCC interception --> Z-Tunnel --> ZIA edge --> Internet
```

ZIA is an enforcement service, not a routing protocol or an endpoint agent. The forwarding mechanism determines what traffic actually reaches it. An allowed policy cannot compensate for traffic that never arrives.

| Method | Steering point | Scope | Typical use | Main constraint |
|---|---|---|---|---|
| GRE | Router or firewall route/PBR | IP traffic selected for tunnel | Large fixed locations | GRE has no native encryption; endpoint/source registration and routing |
| IPsec | Firewall/router VPN | IP traffic selected for tunnel | Branch, SD-WAN | IPsec overhead, supported IKE/NAT-T configuration and capacity |
| Browser PAC | Proxy-aware application | Web/proxy-aware requests | Kiosks, unmanaged browsers, exceptions | Cannot intercept arbitrary raw IP traffic |
| ZCC Z-Tunnel 1.0 | Endpoint proxy or packet interception | Proxy-aware or TCP 80/443 depending on forwarding mode | Web-centric or compatibility deployment | Not general all-port forwarding |
| ZCC Z-Tunnel 2.0 | Endpoint packet interception | Capable of forwarding all ports and protocols | Managed mobile endpoints, broader firewall coverage | Tunnel establishment, exclusions, OS/version and fallback settings |
| Cloud/Branch Connector | Supported connector deployment | Traffic directed to its service path | Workloads/branch use cases without endpoint agents | Separate architecture, onboarding and entitlement |

Primary references: [Choosing traffic forwarding methods](https://help.zscaler.com/zia/choosing-traffic-forwarding-methods), [GRE](https://help.zscaler.com/zia/understanding-generic-routing-encapsulation-gre), [Z-Tunnel versions](https://help.zscaler.com/z-app/about-z-tunnel-1.0-z-tunnel-2.0).

### 1.2 GRE and IPsec topology

Build two independent tunnel paths to service edges in separate service locations. A static route alone does not necessarily prove remote service health. Implement path monitoring and route/PBR failover on the customer gateway. Keep underlay routes to tunnel endpoints outside the tunnel; avoid recursive forwarding.

```text
                         GRE/IPsec A --> Edge A
LAN --> Gateway/PBR ----<
                         GRE/IPsec B --> Edge B
             |
             +--> Underlay route to tunnel endpoints
```

For GRE, Zscaler associates tunnel source/destination addressing with the organization's provisioned tunnel. Preserve relevant internal source IPs if sublocation or surrogate-IP classification is required. A common upstream NAT can remove the distinctions needed by those policies.

Do not treat GRE's lack of encryption as absence of HTTPS encryption: GRE itself does not add confidentiality; an application may independently use TLS. Use IPsec when the tunnel transport requires encryption and the platform/design supports it. Do not assume the two technologies have identical scale limits. Validate the current per-tunnel and per-source-IP limits for the cloud and deployment before choosing tunnel counts.

References: [Configuring GRE tunnels](https://help.zscaler.com/zia/configuring-gre-tunnels), [GRE deployment scenarios](https://help.zscaler.com/zia/gre-deployment-scenarios).

### 1.3 ZCC modes and fallback

Z-Tunnel 1.0 transports connections using HTTP CONNECT-style proxying. A local proxy configuration and a packet-filter-based configuration are not equivalent: the latter can capture web traffic even when an application does not explicitly honor a system PAC.

Z-Tunnel 2.0 carries packets over DTLS or TLS. Actual coverage depends on configured bypasses, client platform, and the effective forwarding profile. A Z-Tunnel 2.0 deployment that falls back to 1.0 may lose non-web coverage. One documented fallback choice explicitly bypasses non-web traffic; another blocks all traffic. This is a security design decision, not just a connectivity preference.

The forwarding profile selects behavior by network state (on trusted, off trusted, VPN trusted, and supported split-VPN state). App profiles include settings affecting the enrolled client's behavior and tunnel exclusions. Do not confuse the app profile with the forwarding profile.

For a branch using both ZCC and GRE, do not put the outer Z-Tunnel 2.0 transport through a GRE tunnel to ZIA. Zscaler recommends avoiding that nesting. Select a deliberate design: site tunnel for branch traffic with appropriate on-network client behavior, or ZCC transport bypassing the site tunnel with supported direct underlay reachability. A NAT device should preserve a consistent public source IP per Z-Tunnel 2.0 client, because distributing its flows across different edges can break establishment.

References: [ZCC forwarding profiles](https://help.zscaler.com/client-connector/configuring-forwarding-profiles-zscaler-client-connector), [Z-Tunnel 2.0 deployment practices](https://help.zscaler.com/client-connector/best-practices-deploying-z-tunnel-2.0), [ZCC app profiles](https://help.zscaler.com/zscaler-client-connector/configuring-zscaler-client-connector-profiles).

### 1.4 Architecture exercise

A state organization has 50,000 managed laptops, 100 sites, guest Wi-Fi and Linux workloads. Select ZCC 2.0 for roaming laptops requiring non-web security, redundant site tunnels for guest and appropriate site traffic, and site/workload forwarding for Linux workloads without agents. Establish an identity strategy separately: a tunnel identifies the location, but is not itself proof of an individual user's identity. If policy depends on a user's group, test that the selected forwarding/authentication method supplies the group.

Verification: inspect actual tunnel state, effective ZCC profile, source identity and location in ZIA logs, and exercise a non-web protocol as well as HTTPS. Force one tunnel failure in a pilot and verify that the expected enforcement path remains available.

## 2. Globally distributed PAC design (A02)

### 2.1 Two different PAC consumers

A browser PAC is JavaScript evaluated by a proxy-aware application. It returns a proxy or direct path; it does not install routes, encapsulate arbitrary IP packets or enforce a firewall policy. For HTTPS the client generally sends CONNECT with the destination host and port. The proxy establishes the upstream connection, and HTTPS inspection, if configured and supported, occurs at the service.

With explicit proxy forwarding, destination resolution is normally performed by the ZIA proxy. This does not mean a client performs no DNS queries: it may resolve the proxy, obtain the PAC, or run PAC functions such as dnsResolve(). Avoid unnecessary DNS-based PAC conditions in global deployments.

### 2.2 Geographic gateway selection

Zscaler hosts default PAC variants including recommended.pac, proxy.pac, mobile_proxy.pac and kerberos.pac. They use geographic service-edge selection. For custom Zscaler-hosted PAC files, gateway macros are substituted by the service when the file is delivered. Use the supported primary and secondary gateway macros rather than one globally hardcoded edge.

Illustrative hosted PAC template (not a production copy of a default PAC):

```javascript
function FindProxyForURL(url, host) {
    host = host.toLowerCase();

    // Only explicit private exceptions.
    if (host === "corp.example" ||
        dnsDomainIs(host, ".corp.example")) {
        return "DIRECT";
    }

    return "PROXY ${GATEWAY}:80; PROXY ${SECONDARY_GATEWAY}:80";
}
```

| Request | Result |
|---|---|
| corp.example | DIRECT |
| payroll.corp.example | DIRECT |
| corp.example.attacker.example | Proxy |
| public.example | Primary proxy, secondary on supported proxy failure |

This template requires Zscaler macro processing; copying it unmodified to a generic PAC web server will not resolve those macros. The explicit absence of DIRECT from the final return means the script itself does not offer direct fallback; independently test client failure handling and upstream firewall controls. The default templates may contain DIRECT. Do not inherit it blindly when a fail-closed requirement exists.

Use separate test URLs for primary/secondary failure, captive portal, PAC server reachability, proxy authentication, and roaming across geographic locations. PAC retrieval geography can be influenced by NAT or egress location: verify the actual delivered script and returned gateway for each population. A destination website's country is not a good substitute for user geography.

References: [Hosted PAC files](https://help.zscaler.com/zia/about-hosted-pac-files), [Default PAC files](https://help.zscaler.com/zia/using-default-pac-files-forward-traffic-zia), [PAC location example](https://help.zscaler.com/zia/how-do-i-write-pac-file-so-browser-forwards-traffic-based-users-location-0), [DNS resolution by forwarding method](https://help.zscaler.com/zia/handling-dns-resolution-various-traffic-forwarding-methods), [PAC firewall requirements](https://help.zscaler.com/zia/viewing-firewall-configuration-requirements-using-pac-files).

### 2.3 PAC with ZCC

In Tunnel with Local Proxy mode, the Forwarding Profile PAC controls whether proxy-aware traffic is sent to the local ZCC listener. The App Profile PAC participates in selecting how captured proxy traffic is forwarded. Exceptions must be placed in the correct layer.

```javascript
function FindProxyForURL(url, host) {
    if (isPlainHostName(host)) return "DIRECT";
    return "PROXY ${ZAPP_LOCAL_PROXY}";
}
```

ZCC replaces ZAPP_LOCAL_PROXY with its actual loopback address and listening port when it consumes this PAC. It is not a public cloud proxy or a universally fixed port number. A DIRECT exception in the local-proxy steering PAC bypasses that local proxy; do not infer that it bypasses every other packet filter or ZPA mechanism.

Reference: [Best practices for PAC files with Client Connector](https://help.zscaler.com/zscaler-client-connector/best-practices-using-pac-files-zscaler-client-connector).

## 3. Workloads and no-client forwarding (A03)

| Requirement | Design |
|---|---|
| Server has ordinary default route and arbitrary TCP/UDP applications | Network tunnel or supported workload connector |
| Server supports HTTP proxy but cannot install ZCC | Explicit proxy configuration with appropriate authentication/location |
| Browser-only endpoint cannot run software | PAC, if browser coverage is sufficient |
| Strict no-default-route web environment | Specific routes to PAC/proxy endpoints plus explicit proxy; validate DNS and authentication dependencies |
| Private web app for a user without ZCC | Consider ZPA Browser Access, subject to app and identity restrictions; not a replacement for arbitrary private TCP access |

In a no-default-route environment the client does not need a route to every internet destination to use an explicit proxy. It needs reachability to the proxy and dependencies needed for the connection (such as DNS, PAC retrieval and IdP). The proxy needs its own upstream reachability. Zscaler documents cloud-specific gateway DNS names for clients without PAC support. Choose names corresponding to the actual tenant cloud.

Do not send internal workload-to-workload traffic to ZIA merely because a workload needs internet protection. Define the route/PBR scope, preserve private paths, and test egress enforcement. With non-proxy-aware workloads, an HTTP_PROXY environment variable is not proof all protocols are forwarded.

References: [No-default-route environments](https://help.zscaler.com/zia/implementing-zscaler-no-default-route-environments), [Choosing traffic forwarding methods](https://help.zscaler.com/zia/choosing-traffic-forwarding-methods), [Application-layer gateway supported applications](https://help.zscaler.com/zia/zia-and-application-layer-gateway-enabled-applications).

## 4. Port and IP enforcement (A04)

### 4.1 Network service versus network application

| Object | Matching characteristic |
|---|---|
| Network service | Transport protocol and source/destination port; custom services supported |
| Destination IP group | IP, FQDN or other supported destination criteria |
| Network application | DPI-based identification of network application traffic |
| URL category | Web resource categorization; not a general L4 ACL |
| DNS Control | DNS request/response handling and domain-oriented DNS enforcement |

DPI application identification may require subsequent packets, whereas port/IP criteria can be evaluated earlier. Zscaler recommends placing appropriate first-packet firewall decisions before rules relying solely on network application classification.

### 4.2 Example policy

Allow the Finance group to reach public SFTP at 203.0.113.42 TCP 22. Deny other use of this service. Assume a ZIA location or Z-Tunnel 2.0 flow with Finance identity available.

| Order | User/group | Destination | Network service | Action |
|---:|---|---|---|---|
| 10 | Finance | 203.0.113.42 | TCP dst 22 | Allow |
| 20 | Any | 203.0.113.42 | TCP dst 22 | Block |
| 30 | Any | Any | HTTP, HTTPS, DNS | Allow for downstream controls |
| Last | Any | Any | Any | Default deny |

Illustrative relative ordering only. Other tenant rules may alter results. The standard web/DNS allow rule lets web/DNS traffic reach richer downstream modules; it is not a blanket override of URL/DNS policy. When firewall is enabled, the documented default filtering rule denies traffic. Check the setting that extends firewall policy to proxy-managed traffic when applicable.

An IP-based firewall exception cannot enforce a URL path, SaaS action, or sensitive data transfer. Do not confuse an application service with a network service, and do not assume a TCP 443 match guarantees traffic is HTTP.

Wildcard FQDN matching for non-web traffic depends on DNS visibility and the required DNS Control/Security entitlement. A direct connection to a destination IP may lack the expected hostname correlation. Test DNS and firewall logs, not just a browser.

References: [Firewall filtering](https://help.zscaler.com/zia/about-firewall-filtering), [Firewall leading practices](https://help.zscaler.com/zia/best-practices-firewall-control-policy), [Network services](https://help.zscaler.com/zia/about-network-services), [Network applications](https://help.zscaler.com/zia/about-network-applications), [Destination IP groups](https://help.zscaler.com/zia/configuring-destination-ip-groups), [Firewall log fields and filters](https://help.zscaler.com/zia/firewall-data-types-and-filters).

## 5. ZPA application segmentation (A05)

### 5.1 Object relationships and connection path

```text
Identity provider --> user authentication and attributes
                                  |
Endpoint/ZCC --> ZPA service edge | --> App Connector --> application
                   authorization  |      outbound service connection

Access policy --> Application Segment or Segment Group
                       |
                       +--> FQDN/IP, ports, protocol, app settings
                       +--> Server Group --> App Connector Group --> connectors
```

An application segment defines a destination and protocol scope. A server group identifies backend mapping and connector-group eligibility. A Segment Group is useful for access-policy grouping. An App Connector Group defines connector membership and reachability. These are not interchangeable.

App Connectors establish outbound connections to ZPA; they do not require unsolicited inbound public connections for standard operation. The app-side connection is established by the connector, so test resolution and reachability from the connector network, not merely from the user's laptop.

### 5.2 Configuration: payroll over HTTPS

1. Ensure redundant connectors are registered and can reach payroll.corp.example on TCP 443.
2. Configure a server group linked to the appropriate connector group; use appropriate explicit or dynamic server mapping.
3. Define an application segment named Payroll: FQDN payroll.corp.example, TCP 443, associated server group, appropriate segment group, bypass using Client Forwarding Policy.
4. Create an access rule for the Payroll identity group and required verified device posture. Do not grant access to the entire server subnet.
5. Verify with an authorized user, an unauthorized user, and a noncompliant device.

The current configuration article identifies the navigation path as Private Access > Private Applications > Defined Application Segments. Use that article for current fields; older ZPA portal labels may differ.

References: [Defined application segments](https://help.zscaler.com/zpa/configuring-defined-application-segments), [About App Connectors](https://help.zscaler.com/zpa/about-connectors), [Connector groups](https://help.zscaler.com/zpa/about-connector-groups), [Dynamic server discovery](https://help.zscaler.com/zpa/how-do-i-enable-dynamic-server-discovery).

### 5.3 Exact Match and Multimatch

Exact Match is the default. A more-specific FQDN or IP segment can take precedence over a broad wildcard/subnet definition. Do not assume the narrower segment inherits ports or access grants from the broader segment.

| Segment | Destination | TCP ports | Server group |
|---|---|---|---|
| Corp | *.corp.example | 22, 443, 8443 | SG-General |
| Payroll | payroll.corp.example | 443 | SG-Payroll |

| Request | Exact Match expectation |
|---|---|
| hr.corp.example:22 | Corp |
| payroll.corp.example:443 | Payroll |
| payroll.corp.example:8443 | No automatic wildcard port inheritance |

Whether the last request is sent directly or dropped must be evaluated with actual client/segment configuration. Zscaler's Application Access article describes both outcomes in different passages; do not memorize a universal result. A direct route may introduce an access path outside ZPA. Test with and without direct backend reachability.

Multimatch permits overlapping application definitions to contribute to matching. If both wildcard and specific FQDN segments use Multimatch, the specific segment's server group can be used even for a port defined only in the wildcard. In this example the SG-Payroll connectors need to reach payroll.corp.example:8443 if that flow can be authorized via the wildcard. Do not design same-FQDN Multimatch segments with different server groups; the official documentation warns that this can produce unpredictable connector selection.

Additional documented restrictions: Source IP Anchoring does not support Multimatch; Multimatch limits health reporting to On Access or None. Verify feature availability in the tenant.

References: [Multimatch](https://help.zscaler.com/zpa/using-app-segment-multimatch), [Application access](https://help.zscaler.com/zpa/understanding-application-access), [Defined application segments](https://help.zscaler.com/zpa/configuring-defined-application-segments).

## 6. Application Discovery (A06)

Application Discovery observes user-initiated requests covered by a broad application segment. It is not an active network scanner that inventories every listening host.

### Deployment example

| Setting | Pilot value |
|---|---|
| Domain | *.corp.example |
| TCP/UDP ranges | Required broad ranges; exclude DNS port 53 |
| Server group | SG-Discovery |
| Eligible identity | Discovery pilot group |
| Expiration | Defined project milestone |

Create the wildcard/subnet segment, allow the pilot identities through an access policy, and exercise normal workflows. Review the Applications dashboard's discovered applications. Identify required hostnames/ports, validate ownership and connector reachability, create explicit segments and narrowly scoped access rules. When introducing a more-specific definition under Exact Match, add its policy as part of the same change. Retire the broad pilot rule after validating the replacement coverage.

The source guide uses wide port ranges excluding TCP and UDP 53 and indicates that a lone asterisk is not eligible for discovery. DNS search domains can help clients that use short hostnames. Do not capture the IdP in a discovery segment without addressing the documented bypass requirements: authentication itself must remain reachable.

Do not confuse Application Discovery (which destinations users request) with Dynamic Server Discovery (resolving backend servers for app requests). Neither is a substitute for correct access policy.

References: [Application Discovery deployment guide](https://help.zscaler.com/zscaler-deployments-operations/application-discovery-deployment-and-operations-guide), [Applications dashboard](https://help.zscaler.com/zpa/viewing-applications-dashboard), [Dynamic server discovery](https://help.zscaler.com/zpa/how-do-i-enable-dynamic-server-discovery).

## 7. App Connector sizing and placement (A07)

### 7.1 Published throughput guidance

The official Linux deployment guide provides the following planning figures for its recommended standard connector specifications. Throughput is aggregate inbound plus outbound application traffic, not a per-flow rate. These are guidelines, not guaranteed performance or universal appliance limits.

| Share of applications with double encryption | Published per-connector throughput |
|---:|---:|
| 0% | 500 Mbps |
| 25% | 437.5 Mbps |
| 50% | 375 Mbps |
| 75% | 312.5 Mbps |
| 100% | 250 Mbps |

Source: [App Connector deployment guide for Linux, throughput section](https://help.zscaler.com/zpa/app-connector-deployment-guide-linux).

The same guide describes scaling to as much as 1 Gbps using more capable hardware, giving an example of eight vCPUs for a VM (four physical CPU cores) and 8 GB RAM, plus suitable network capacity. Do not assume 1 Gbps applies to every connector or feature mix. Specialized hardware appliances have different specifications. Verify the exact platform and sizing documentation.

### 7.2 N+1 math

For a homogeneous group with design throughput B and usable per-connector capacity C:

```text
Ncapacity = ceil(B / C)
Ninstalled = Ncapacity + 1
```

Use consistent units and account for both traffic directions once. N+1 preserves the modeled capacity after a single failure; it does not guarantee individual session survival or availability after a full site failure.

| Aggregate peak | Per connector | Minimum N+1 |
|---:|---:|---:|
| 1 Gbps | 500 Mbps | 3 |
| 1 Gbps | 250 Mbps | 5 |
| 2.5 Gbps | 500 Mbps | 6 |
| 2.5 Gbps | 375 Mbps | 8 |
| 2.5 Gbps | 250 Mbps | 11 |
| 2.5 Gbps | 1 Gbps assumed usable | 4 |

Example: 2.5 Gbps, 50% double-encryption row. Ceiling of 2500/375 = 7 active connectors. Install 8 to meet strict N+1. Seven surviving connectors provide 2625 Mbps under the stated planning model. This has little growth headroom; production design may require more.

The documentation gives a range of connector counts for some examples. In exam questions that explicitly require carrying the full peak during a single failure, calculate the strict N+1 minimum instead of selecting the lower end of an illustrative range.

### 7.3 Double encryption

```text
Default:   ZCC == TLS ==> Service Edge == TLS ==> App Connector --> Backend
Optional:  ZCC <==== additional inner encrypted application payload ====> Connector
```

The default outer transport is encrypted on both sides of the edge. The optional inner layer keeps the application payload encrypted within the broker. It does not automatically encrypt the separate connector-to-backend connection. Native HTTPS or SSH already protects its application payload; unnecessary extra layers consume connector resources.

The vendor notes that double encryption traffic can incur roughly twice the connector processing cost of ordinary traffic. Its application-percentage sizing table above is a published approximation, not an exact traffic-weighted formula. In a real deployment measure the bandwidth share, not just the count of applications. Do not invent intermediate throughput values using an unvalidated formula.

Double encryption applies at the FQDN level: separate segments sharing an FQDN can inherit the encryption behavior even on different ports. Client and connector certificate chains must have a common trusted root for this feature.

Reference: [Understanding double encryption](https://help.zscaler.com/zpa/about-double-encryption).

### 7.4 Why user location matters

Connector selection considers user location and connector-to-application latency, among other applicable configuration. Users geographically close to a connector are not necessarily close to the backend. Connector placement must follow backend routing and DNS, not merely where employees live.

If on-prem users previously accessed apps directly and are migrated to universal ZTNA, their traffic becomes a new load on connectors and, if used, private edges. Historic remote VPN throughput alone then underestimates total load. If on-prem users bypass ZPA, do not count their bypass traffic as ZPA throughput. For a private edge serving local and remote populations, verify actual local/WAN path and available network capacity independently.

Example:

| Existing remote peak | Newly brokered local peak | Design peak before margin |
|---:|---:|---:|
| 800 Mbps | 1,700 Mbps coincident | 2,500 Mbps |

This is an illustrative traffic model, not a vendor rule that all on-prem users consume a fixed multiple of remote-user bandwidth.

### 7.5 Failure domains

For two isolated data centers that cannot reach one another's applications, calculate capacity per backend reachability domain. Install redundant connectors where each required app is reachable. An idle connector in the wrong data center cannot replace a failed local connector. Spread VMs across host and network failure domains. Connectors operate independently; they do not form a state-synchronizing firewall HA pair.

Validate current per-platform resource sizing, active load and throughput with production-like concurrency and encryption features. Measure a connector failure, new connection establishment and existing session behavior separately. Do not promise session preservation without testing.

References: [App Connectors](https://help.zscaler.com/zpa/about-connectors), [Connector groups](https://help.zscaler.com/zpa/about-connector-groups), [Application load balancing and HA](https://help.zscaler.com/zpa/configuring-application-load-balancing-and-high-availability).

**Open verification item:** The exact separate sizing-chart revision referenced by the exam (including any user-count or location-specific VM resource rows) was not independently retrievable. The Linux throughput chart above was verified; consult the current deployment prerequisites for the platform selected by the exam scenario.

## 8. Implement least-privilege access policies (A08)

ZPA has multiple independent policy sets: access (authorization), client forwarding (whether the client sends traffic to ZPA), redirection (service-edge preference), timeout and other feature policies. Allowing a destination in client forwarding does not grant authorization.

| Policy object | Role |
|---|---|
| IdP/SAML attributes, SCIM groups | Identity and entitlement context |
| Posture profile | Device condition evaluation |
| Application segment/group | Protected resource scope |
| Access policy | Permit/block access to the identified application |
| Client forwarding policy | Forward or bypass client request |
| Server/connector group | Backend path selection |

Example rule: Payroll application AND Payroll-Employees identity AND verified Corporate-Managed posture = Allow. No other matching allow = implicit block. Use a separate rule for an exception, such as scoped emergency access, with explicit business approval and narrow conditions. Do not assume a user in a deny group is automatically denied if an earlier broad allow matches.

Configure posture profiles with checks available on the target OS and client type. A certificate check only works if the expected certificate is provisioned; an endpoint security integration needs working telemetry. Require the verified posture state in the policy. An installed ZCC agent alone does not prove compliance.

The policies article documents that the SAML NameID itself is not supported as a SAML criterion in access/timeout rules. To match the same identity value, emit it as an ordinary supported SAML attribute instead. Check the actual SAML/SCIM criteria and rule Boolean expression. Avoid assuming all criteria are ORed or that group membership is evaluated dynamically by querying the IdP on every packet. The product has introduced newer policy group and negation features; confirm what is available in the tenant.

References: [Understanding policies](https://help.zscaler.com/zpa/about-policies), [Access policy](https://help.zscaler.com/zpa/about-accesspolicy), [Access policy operations guide](https://help.zscaler.com/zscaler-deployments-operations/access-policy-deployment-and-operations-guide), [Device posture profiles](https://help.zscaler.com/z-app/configuring-device-posture-profiles-zpa).

## 9. Verify least-privilege enforcement (A09)

Under standard documented access-policy behavior, ZPA identifies the relevant application definition, evaluates applicable policies in order and applies the first match. Unmatched access is blocked. In contrast, unmatched client forwarding defaults to forwarding an otherwise eligible application. This distinction is important on the exam.

### Test matrix

| Identity | Posture | Destination | Expected ZPA result |
|---|---|---|---|
| Payroll | Verified | Payroll:443 | Allow, assuming reachability |
| Payroll | Failed | Payroll:443 | Deny |
| Other group | Verified | Payroll:443 | Deny |
| Payroll | Verified | Different protected app | Deny absent another allow |
| Payroll | Verified | Payroll:8443, undefined port | No authorized ZPA access via defined 443 rule; test direct/drop outcome |
| Payroll | Verified | Payroll:443, app bypassed | ZPA access policy not enforcing that direct path |

Observe the actual matched app/segment and access-policy rule, identity, posture result, service edge and connector/session status in appropriate ZPA user activity diagnostics. Compare with client logs and backend listener checks when authorization succeeds but the connection fails. Field names vary by portal and log schema; do not infer a block solely from the browser error.

Re-evaluation of already established sessions, posture changes mid-session, and SCIM propagation latency require separate testing with the tenant's policy, timeout and client versions. Do not claim instantaneous revocation of every active TCP flow without proof.

Reference: [Understanding policies](https://help.zscaler.com/zpa/about-policies).

## 10. Trusted networks, bypass and Private Service Edge (A10)

### 10.1 Three distinct mechanisms

| Mechanism | Effect |
|---|---|
| ZCC network-state forwarding profile | Can enable or disable ZPA on a recognized network state |
| Application segment bypass | Per-application Always, On Corporate Network, or Use Client Forwarding Policy |
| Client Forwarding Policy | Conditional steering for eligible application requests |

The default segment bypass option delegates to Client Forwarding Policy; with no matching rule the default is forwarding. Always or On Corporate Network set at the segment take precedence over newly configured client forwarding rules. Thus a policy intended to forward a sensitive app cannot simply override a conflicting segment bypass setting.

Define trusted-network criteria in ZCC first. Avoid using a trust-signal domain that ZPA itself intercepts, unless the documented Always bypass requirement is satisfied. Otherwise the trust determination risks depending on the service whose forwarding state it controls.

### 10.2 Two opposite business requirements

| Requirement | ZPA path |
|---|---|
| Avoid ZTE entirely while on campus | Deliberate trusted-network bypass; direct internal DNS/routing |
| Universal ZTNA with local enforcement | Keep ZPA enabled on campus and use an appropriate Private Service Edge |

```text
Campus bypass:      Laptop ---------------------> Internal app
Universal ZTNA:     Laptop --> Local PSE --> App Connector --> Internal app
Remote ZTNA:        Laptop --> Eligible service edge --> Connector --> Internal app
```

A PSE is a customer-dedicated ZPA broker, not an App Connector. Unlike a connector, a PSE needs to accept incoming ZCC and connector connections on the documented ports. PSEs provide localized enforcement; they are not limited by definition to on-campus clients. Remote access requires appropriate reachability and redirection configuration. Deploy redundantly and size PSEs separately. The virtual PSE prerequisites describe a 500 Mbps aggregate planning guideline and a base specification of 4 cores/8 GB RAM for up to 2,000 active users (10 GB with ZDX); consult platform-specific higher-user and hardware sizing.

For local-only use, configure a reliable trusted-network definition, PSE association/redirection and ZCC forwarding behavior that continues to use ZPA. Merely enabling a PSE does not guarantee it will be selected. Verify the edge selection and actual user-to-app path. Public-edge fallback behavior depends on configuration and reachability; test rather than assuming universal failover.

References: [Bypass settings](https://help.zscaler.com/zpa/configuring-bypass-settings), [ZCC forwarding profiles](https://help.zscaler.com/client-connector/configuring-forwarding-profiles-zscaler-client-connector), [Private Service Edges](https://help.zscaler.com/zpa/about-private-service-edges), [PSE redirection criteria](https://help.zscaler.com/zpa/understanding-private-service-edge-redirection-criteria), [PSE prerequisites](https://help.zscaler.com/zpa/zpa-service-edge-deployment-prerequisites).

## 11. Y Engine and automated root-cause analysis (A11)

Y Engine is the blueprint's terminology for ZDX machine-assisted root cause analysis. Do not look for a separate network appliance or assume a separate Y Engine administrative portal.

ZDX gathers application response metrics, path metrics and endpoint health. Its automated RCA examines anomalies and related observations to identify candidate contributing factors and recommend diagnostic next actions. Zscaler documents point-in-time, interval and comparison analysis in its product explanation. Current product materials also describe a newer ZDX Agent natural-language analysis experience. Do not assume every tenant or license exposes identical UI controls.

Operational workflow:

1. Find the affected user/app and the incident interval.
2. Select the degraded experience observation or analysis action available in the tenant.
3. Review suggested contributors and corroborate them against raw network, app and device measurements.
4. Compare affected users to users on other devices, sites and paths.
5. Send the relevant observations to the owner of the affected component; validate recovery.

Example: At 09:12, 80 users at one site show poor scores. Their application server response is stable, but first-hop loss rises sharply. RCA suggesting a local access network problem is plausible. Verify it against other users on the same WLAN and local telemetry rather than changing the ZIA global inspection policy.

RCA is not proof of causation, does not repair a WAN circuit by itself, and cannot diagnose a component that supplies no relevant observable evidence.

References: [Zscaler ML-powered RCA explanation](https://www.zscaler.com/blogs/product-insights/resolving-tickets-faster-and-improving-user-experience-machine-learning), [Network Intelligence dashboard](https://help.zscaler.com/zdx/monitoring-network-intelligence-dashboard), [2024 release summary](https://help.zscaler.com/zdx/release-upgrade-summary-2024), [Current ZDX product description](https://www.zscaler.com/products-and-solutions/zscaler-digital-experience-zdx).

## 12. ZDX probe placement (A12)

### 12.1 Probe and metric types

| Data source | Measurements / purpose | Not sufficient to prove |
|---|---|---|
| Endpoint device metrics | CPU, memory, local network/device conditions | SaaS server health |
| Web Probe | Synthetic HTTP(S) application timing and availability; available DNS/connection/response breakdown | Exact internal backend root cause |
| Cloud Path Probe | Hop-by-hop path latency, loss and path changes | That the final application renders correctly |
| Zscaler Managed Web/Cloud Path Probe | Synthetic measurement initiated at a Zscaler service location | End-user Wi-Fi or device health |
| Diagnostics session | Higher-resolution collection during investigation | Historical evidence before collection if not already monitored |

ZDX probes are normally configured proactively on relevant applications, not created only after a user complains. For predefined applications, the configuration documentation says Web and Cloud Path probes are enabled by default on onboarding. ZDX score documentation describes a five-minute probe interval; settings, feature and version can affect what is collected. Diagnostics documentation describes one-minute measurements during its session.

### 12.2 Observation-point design

```text
Device ---- WLAN ---- ISP ---- ZIA/ZPA path ---- Application
   |          |         |             |                |
   +-- Endpoint Cloud Path Probe ----------------------+
   +-- Web Probe --------------------------------------+
   +-- Device health

                       Zscaler managed observation ----> App
                       (where supported)
```

Instrument the user population experiencing the issue, plus a control cohort. Prefer the actual access path, not an arbitrary ping to a server. Managed probes offer additional service-side vantage points for supported destinations. They do not automatically replicate an endpoint's private application authorization or user session.

Example observations (synthetic, not lab measurements):

| Case | Device CPU | First-hop loss | Path latency | App server response | Initial fault domain |
|---|---:|---:|---:|---:|---|
| A: one laptop | 98% | 0% | 35 ms | 120 ms | Endpoint resource contention |
| B: one WLAN | 20% | 12% | 150 ms | 120 ms | Local access network |
| C: one ISP | 20% | 0% | 250 ms | 120 ms | ISP/intermediate path |
| D: multiple regions | 20% | 0% | 35 ms | 2,400 ms | Shared application/service |

The numbers are illustrative. Check measurement consistency, baseline, sample size and whether the timing metric includes upstream delays. An intermediate hop reporting loss without downstream loss can reflect ICMP deprioritization rather than forwarding loss; corroborate before assigning ownership.

References: [Configure a probe](https://help.zscaler.com/zdx/configuring-probe), [ZDX score](https://help.zscaler.com/zdx/about-zdx-score), [Cloud Path](https://help.zscaler.com/zdx/evaluating-cloud-path), [Managed probes](https://help.zscaler.com/zdx/configuring-zscaler-managed-probes), [Diagnostics](https://help.zscaler.com/zdx/about-diagnostics).

## 13. Lab validation backlog

All exercises below are proposed. No results are represented as having been observed in a real tenant.

| Lab | Configuration/test | Evidence and acceptance |
|---|---|---|
| L01: forwarding modes | Compare PAC, Z-Tunnel 1.0 and 2.0 using web and non-web traffic | Client logs, effective path, firewall/web verdicts; document coverage |
| L02: PAC | Fetch rendered PAC from two network locations; test apex, suffix, lookalike and both proxies unavailable | Effective PAC return and actual connection path |
| L03: firewall | Allow a scoped TCP service; test another identity and unapproved port | Exact matched rule and destination/service; both deny tests fail as intended |
| L04: segment overlap | Define wildcard and specific FQDN with differing ports; test Exact Match and Multimatch | Capture actual steering, matched segment/policy, connector selection, backend reachability |
| L05: discovery | Scoped wildcard pilot; create explicit segment and access rule; retire pilot | Discover known requested app; explicit access survives; unauthorized access denied |
| L06: HA | Disable one pilot connector during synthetic traffic | New connection success, existing-session behavior, remaining connector load |
| L07: posture | Same user/app with passing and failing posture, and unauthorized identity | Policy and posture results consistent with intended access |
| L08: trusted network | Test off/on-network, segment bypass versus forwarding policy, then local PSE | Actual service edge, direct route, access verdict and log presence |
| L09: ZDX | Introduce controlled endpoint load, local packet loss or delayed lab app response separately | Metric attribution and RCA candidate compared to induced cause |

Use an isolated pilot group and lab destinations. Record client version, tenant/cloud, feature configuration, timestamp, expected result, observed result and evidence. Restore original settings after each lab.

## 14. Exam checkpoints

1. Z-Tunnel 1.0 is CONNECT-oriented; 2.0 can carry all ports/protocols. Fallback may change coverage.
2. A PAC return of DIRECT is a steering decision, not a security authorization.
3. Zscaler-hosted gateway macros and the ZCC local-proxy macro are consumed by different mechanisms.
4. A non-web L4 requirement needs suitable forwarding and network-layer controls.
5. A ZPA segment describes an app; server/connector groups describe backend reachability.
6. Discovery is request-driven and should be retired when explicit definitions replace it.
7. Size connectors by aggregate demand, encryption/features and failure domain. Calculate strict N+1.
8. Exact Match does not imply wildcard inheritance; Multimatch changes behavior and connector selection.
9. Default client forwarding is forward; default app authorization is deny.
10. Segment bypass takes precedence over client forwarding rules. Direct access is not ZPA-enforced.
11. A Private Service Edge is a broker, not a bypass or a connector.
12. ZDX probes provide ongoing measurements. RCA is a hypothesis supported by telemetry, not guaranteed proof.

## 15. Source and validation limitations

The source links in each section point to official technical articles or Zscaler product engineering explanations retrieved during research on December 13, 2026. The Zscaler help site is a JavaScript application; several direct page opens returned only its JavaScript shell. In those cases indexed official documentation excerpts were used, and full-page verification was not possible. The missing-port direct-versus-drop distinction and separate sizing-chart version remain explicit open items. No tenant lab results or proprietary exam questions are included. The six-domain embedded blueprint is the study scope, not a claim that every public exam revision has the same weights.

